module.exports = {
  apps: [
    {
      name: 'do2-api',
      script: '/home/ubuntu/do2/server/index.cjs',
      cwd: '/home/ubuntu/do2',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'production',
        PORT: 3003
      },
      error_file: '/home/ubuntu/.pm2/logs/do2-api-error.log',
      out_file: '/home/ubuntu/.pm2/logs/do2-api-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true
    }
  ]
};
