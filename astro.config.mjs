import preact from '@astrojs/preact';

export default {
  integrations: [
    preact({
      include: ['src/components/NavToggle.tsx'],
    }),
  ],
};
