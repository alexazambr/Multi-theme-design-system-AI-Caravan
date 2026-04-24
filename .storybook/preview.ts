import '../app/globals.css'
import type { Preview } from '@storybook/nextjs-vite'

const preview: Preview = {
  globalTypes: {
    brand: {
      name: 'Brand',
      description: 'Select brand theme',
      defaultValue: 'core',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'core', title: 'Core' },
          { value: 'vibe', title: 'Vibe' },
          { value: 'night', title: 'Night' },
        ],
      },
    },
  },

  decorators: [
    (Story, context) => {
      const brand = context.globals.brand
      document.documentElement.setAttribute('data-brand', brand)
      return Story()
    },
  ],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
