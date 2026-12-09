import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  ignores: ['.cache/**', '.nuxt/**', '.output/**', 'dist/**']
}, {
  files: ['**/*.vue'],
  rules: {
    'vue/block-lang': ['error', { script: { lang: 'ts' }, style: { lang: 'scss' } }]
  }
}).override('nuxt/stylistic', {
  rules: { '@stylistic/comma-dangle': ['error', 'never'] }
})
