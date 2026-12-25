export default {
  async redirects() {
    return [
      { source: "/contact", destination: "/about#contact", permanent: false },
    ];
  },
};
