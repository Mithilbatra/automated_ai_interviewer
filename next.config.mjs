/** @type {import('next').NextConfig} */
const nextConfig = {
    // Recorded answers are uploaded through a server action; the default limit is 1 MB.
    experimental: { serverActions: { bodySizeLimit: '4mb' } },
};

export default nextConfig;
