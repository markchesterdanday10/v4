module.exports = {
  ...require('@upstatement/prettier-config'),
  // Sorts Tailwind classes in className attributes and clsx() calls
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindStylesheet: './src/styles/global.css',
  tailwindFunctions: ['clsx'],
};
