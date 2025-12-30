module.exports = {
  apps: [
    {
      name: "my-api",
      script: "./index.js",
      instances: "max",
      exec_mode: "cluster",
      watch: false,  // disable in production
      env: {
        NODE_ENV: "development",
      },
      env_production: {
        NODE_ENV: "production"
      }
    }
  ]
}
