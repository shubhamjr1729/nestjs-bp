module.exports = [
  {
    name: 'auth-api',
    script: './dist/apps/auth/src/main.js',
    env_development: {
      APP_PORT: 5001,
    },
    watch: true,
  },
];
