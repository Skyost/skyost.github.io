import { expect, test } from '@playwright/test'

test('the static root hydrates before selecting French and remembers an explicit language choice', async ({ page }) => {
  const warnings: string[] = []
  page.on('console', (message) => {
    if (/hydration/i.test(message.text())) warnings.push(message.text())
  })

  await page.goto('/?from=portfolio#contact')
  await expect(page).toHaveURL(/\/fr\/?\?from=portfolio#contact$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr-FR')

  await page.getByRole('link', { name: 'Read in English' }).click()
  await expect(page).toHaveURL(/\/\?from=portfolio#contact$/)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'My projects' })).toBeVisible()
  expect(warnings).toEqual([])
})

test('the catalogue filters both sections on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/fr/')
  await expect(page.getByText(/Yet Another Developer/)).toBeInViewport()
  const others = page.getByRole('region', { name: 'Mes autres projets' })
  const count = page.locator('#projects').getByRole('status')
  const titles = others.getByRole('heading', { level: 3 })
  await expect(titles).toHaveText([
    'agreg.skyost.eu', 'Bonsoir', 'Think Dumb', 'Five Little Killer Stories', 'Mathonaut',
    'Beerstory', 'Rate My App', 'Révise tes maths !', 'Better I-Prof'
  ])
  await expect(count).toHaveText('14 projets affichés')
  await expect(page.getByRole('link', { name: /Sur GitHub.*Voir mes dépôts/ })).toHaveAttribute('href', 'https://github.com/Skyost?tab=repositories')
  await expect(page.getByRole('link', { name: /Bonsoir/ })).toHaveAttribute('href', 'https://bonsoir.skyost.eu')
  const revise = others.getByRole('listitem').filter({ hasText: 'Révise tes maths !' })
  await expect(revise.getByRole('link', { name: /^Révise tes maths/ })).toHaveAttribute('href', 'https://revise.mes-cours-de-maths.fr/')
  await expect(revise.getByRole('link', { name: /App Store/ })).toHaveAttribute('href', 'https://apps.apple.com/app/id6848731253')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)

  await page.getByRole('button', { name: 'Enseignement' }).click()
  await expect(page.locator('.project-card h3')).toHaveText(['Café Latte', 'Mes cours de maths'])
  await expect(titles).toHaveText(['agreg.skyost.eu', 'Révise tes maths !', 'Better I-Prof'])
  await expect(count).toHaveText('5 projets affichés')
  await page.getByRole('button', { name: 'Jeux' }).click()
  await expect(titles).toHaveText(['Five Little Killer Stories', 'Mathonaut'])
  await expect(count).toHaveText('3 projets affichés')
  await page.getByRole('button', { name: 'Applications' }).click()
  await expect(titles).toHaveText(['Think Dumb', 'Beerstory', 'Révise tes maths !'])
  await expect(count).toHaveText('6 projets affichés')
})

test('the libraries shortcut and filter share one gallery in both languages', async ({ page }) => {
  await page.goto('/fr/?from=portfolio')
  async function checkLogos() {
    for (const [name, file] of [['Bonsoir', 'bonsoir.svg'], ['Rate My App', 'rate-my-app.svg']]) {
      const logo = page.getByRole('link', { name }).locator('img')
      await expect(logo).toHaveAttribute('src', `/images/logos/${file}`)
      await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    }
  }
  await checkLogos()
  await page.getByRole('link', { name: 'Bibliothèques', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Bibliothèques' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.project-card h3')).toHaveText(['Bonsoir', 'Rate My App'])
  await checkLogos()
  await expect(page.locator('#other-projects')).toHaveCount(0)
  await expect(page.locator('#projects').getByRole('status')).toHaveText('2 projets affichés')
  await expect(page.locator('.pub-dev')).toHaveAttribute('href', 'https://pub.dev/publishers/skyost.eu/packages')

  await page.getByRole('link', { name: 'Read in English' }).click()
  await expect(page).toHaveURL('/?from=portfolio#libraries')
  await expect(page.getByRole('button', { name: 'Libraries' })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'All', exact: true }).press('Enter')
  await expect(page).toHaveURL('/?from=portfolio#projects')
  await expect(page.getByRole('region', { name: 'My other projects' }).getByRole('listitem')).toHaveCount(9)
  await expect(page.getByRole('link', { name: /On GitHub.*Browse my repositories/ })).toBeVisible()
  await page.getByRole('button', { name: 'Libraries' }).press('Space')
  await expect(page).toHaveURL('/?from=portfolio#libraries')
  await expect(page.getByRole('link', { name: 'Rate My App' })).toHaveAttribute('href', 'https://pub.dev/packages/rate_my_app')
})

test('scrolling a project into reading view reveals it once', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/fr/')
  await expect(page.getByRole('button', { name: 'Voir ma photo' })).toBeVisible()
  await page.evaluate(() => document.fonts.ready)

  const card = page.locator('#project-authenticator')
  const untilEdge = await card.evaluate(element => element.getBoundingClientRect().top - innerHeight + 20)
  await page.mouse.wheel(0, Math.ceil(untilEdge))
  await expect(card).toBeInViewport()
  expect(await card.evaluate(element => Number(getComputedStyle(element).opacity))).toBeLessThan(0.5)

  await page.mouse.wheel(0, 100)
  await page.waitForFunction(() => {
    const card = document.getElementById('project-authenticator')!
    const opacity = Number(getComputedStyle(card).opacity)
    return opacity > 0.3 && opacity < 1 && card.getBoundingClientRect().top < innerHeight - 60
  })
  await expect(card).toHaveCSS('opacity', '1')
  await page.mouse.wheel(0, -250)
  await expect(card).not.toBeInViewport()
  await page.mouse.wheel(0, 250)
  await expect(card).toBeInViewport()
  expect(await card.evaluate(element => element.getAnimations().length)).toBe(0)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  const next = page.locator('#project-maths')
  await expect(next).toHaveCSS('opacity', '1')
  await page.mouse.wheel(0, 380)
  await expect(next).toBeInViewport()
  expect(await next.evaluate(element => element.getAnimations().length)).toBe(0)
})

test('filter reflow can be interrupted and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/fr/#projects')
  const filters = page.getByRole('group', { name: 'Filtrer les projets' })
  const education = filters.getByRole('button', { name: 'Enseignement' })
  await expect(education).toBeEnabled()
  await filters.scrollIntoViewIfNeeded()

  const wasMoving = await education.evaluate(async (button) => {
    button.click()
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
    return document.querySelector('.project-grid')!.getAnimations({ subtree: true })
      .some(animation => animation.id === 'grid-reflow')
  })
  expect(wasMoving).toBe(true)

  await filters.getByRole('button', { name: 'Jeux' }).press('Enter')
  await expect(page.locator('.project-card h3')).toHaveText(['Mobile Werewolf'])
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await education.press('Space')
  await expect(page.locator('.project-card h3')).toHaveText(['Café Latte', 'Mes cours de maths'])
  await expect(education).toBeFocused()
  expect(await page.locator('.project-grid').evaluate(grid => grid.getAnimations({ subtree: true }).length)).toBe(0)
})

test('project, library and contact icons respond to keyboard focus and the motion preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/fr/#skills')
  await page.locator('.pub-dev').focus()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: /agreg.skyost.eu/ })).toBeFocused()
  for (const name of [/agreg.skyost.eu/, /Bonsoir/]) {
    const link = page.getByRole('link', { name })
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await link.focus()
    const icon = link.locator('.project-art > *')
    const arrow = link.locator('.project-arrow')
    await expect(arrow).not.toHaveCSS('transform', 'none')
    await expect(icon).not.toHaveCSS('transform', 'none')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await expect(arrow).toHaveCSS('transform', 'none')
    await expect(icon).toHaveCSS('transform', 'none')
  }

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const social = page.getByRole('link', { name: 'Bluesky', exact: true })
  const send = page.getByRole('button', { name: 'Envoyer le message' })
  for (const control of [social, send]) {
    await control.focus()
    await expect(control.locator('svg')).not.toHaveCSS('transform', 'none')
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(send.locator('svg')).toHaveCSS('transform', 'none')
})

test('switching portraits swaps the name and alias and keeps the selected portrait across languages', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/fr/')
  const heading = page.getByRole('heading', { level: 1 })
  const motto = page.locator('#intro-motto')
  const front = page.locator('.portrait-switch .front')

  async function expectAvatar() {
    await expect(heading).toHaveText('Skyost')
    await expect(motto).toContainText('a.k.a. Hugo Delaunay')
    await expect(front.locator('img')).toHaveAttribute('src', '/images/skyost.webp')
    await expect(front.locator('.caption')).toHaveText('Skyost')
  }

  async function expectPhoto(caption: string) {
    await expect(heading).toHaveText('Hugo Delaunay')
    await expect(motto).toContainText('a.k.a. Skyost')
    await expect(front.locator('img')).toHaveAttribute('src', '/images/hugo-delaunay.jpg')
    await expect(front.locator('.caption')).toHaveText(caption)
  }

  await expectAvatar()
  await page.getByRole('button', { name: 'Voir ma photo' }).press('Enter')
  await expectPhoto('Moi (Hugo D.)')

  await page.getByRole('link', { name: 'Read in English' }).click()
  await expect(page).toHaveURL(/\/$/)
  await expectPhoto('Me (Hugo D.)')
  await page.getByRole('button', { name: 'Back to my avatar' }).press('Space')
  await expectAvatar()
  await expect(page.getByRole('button', { name: 'See my photo' })).toBeFocused()
})

test('contact and footer open the same support dialog, show its focus ring only for the keyboard and recover focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/fr/#contact')
  const trigger = { name: 'Soutenir mes projets', exact: true }
  const contact = page.locator('#contact').getByRole('button', trigger)
  const footer = page.getByRole('contentinfo').getByRole('button', trigger)
  const dialog = page.getByRole('dialog', trigger)
  const close = dialog.getByRole('button', { name: 'Fermer' })
  const paypal = dialog.getByRole('link', { name: 'PayPal' })
  const kofi = dialog.getByRole('link', { name: 'Ko-fi' })

  await contact.press('Enter')
  await expect(close).toBeFocused()
  await expect(close).toHaveCSS('outline-style', 'solid')
  await expect(paypal).toHaveAttribute('href', 'https://paypal.me/Skyost')
  await expect(kofi).toHaveAttribute('href', 'https://ko-fi.com/Skyost')
  await page.keyboard.press('Tab')
  await expect(paypal).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(kofi).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(close).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(contact).toBeFocused()

  await footer.click()
  await expect(dialog).toBeInViewport({ ratio: 1 })
  await expect(close).toBeFocused()
  await expect(close).toHaveCSS('outline-style', 'none')
  await close.click()
  await expect(dialog).toBeHidden()
  await expect(footer).toBeFocused()
})

test('a failed contact request preserves the draft and a successful retry clears it', async ({ page }) => {
  const message = 'Un message de test suffisamment long pour remplir le formulaire. '.repeat(2)
  await page.route('https://www.google.com/recaptcha/api.js*', route => route.fulfill({
    contentType: 'text/javascript',
    body: 'window.grecaptcha = { ready: fn => fn(), render: () => 1, execute: async () => "local-test" }'
  }))

  let attempts = 0
  await page.route('https://formspree.io/**', async (route) => {
    expect(route.request().postDataJSON()).toEqual({
      'name': 'Visiteur',
      '_replyto': 'visiteur@example.test',
      'subject': 'Test',
      'message': message,
      'g-recaptcha-response': 'local-test'
    })
    attempts++
    await route.fulfill({ status: attempts === 1 ? 422 : 200, json: { ok: attempts > 1 } })
  })

  await page.goto('/fr/')
  const body = page.getByRole('textbox', { name: 'Message', exact: true })
  const submit = page.getByRole('button', { name: 'Envoyer le message' })
  await page.getByLabel('Nom ou pseudonyme').fill('Visiteur')
  await page.getByLabel('Adresse e-mail').fill('visiteur@example.test')
  await page.getByLabel('Objet').fill('Test')
  await body.fill(message)
  await submit.click()
  await expect(page.getByText('Le message n’a pas pu être envoyé.', { exact: false })).toBeVisible()
  await expect(body).toHaveValue(message)
  await submit.click()
  await expect(page.getByText('Merci, votre message a bien été envoyé.')).toBeVisible()
  await expect(body).toHaveValue('')
  expect(attempts).toBe(2)
})
