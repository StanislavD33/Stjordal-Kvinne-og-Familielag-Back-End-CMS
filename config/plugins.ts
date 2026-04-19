import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  email: {
    config: {
      provider: 'sendgrid',
      providerOptions: {
        apiKey: env('SENDGRID_API_KEY'),
      },
      settings: {
        defaultFrom: 'stas.mihno33@gmail.com',
        defaultReplyTo: 'stas.mihno33@gmail.com',
      },
    },
  },
});

export default config;