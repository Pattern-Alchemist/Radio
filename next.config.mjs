import nextIntl from 'next-intl/plugin';

const withNextIntl = nextIntl('./i18n/request.ts');

const nextConfig = withNextIntl({
  experimental: {
    serverActions: true
  }
});

export default nextConfig;
