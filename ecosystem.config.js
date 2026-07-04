const path = require("node:path");

const ENV_PATH = path.join(__dirname, "backend", ".env");

module.exports = {
  apps: [
    {
      name: "form-jersey",
      cwd: path.join(__dirname, "backend"),
      script: "dist/server.js",
      // PM2's own `env_file` option doesn't reliably merge values into the
      // process env across versions, so load backend/.env the same way
      // `node backend/dist/server.js` would outside PM2: Node's native
      // --env-file flag (stable since Node 20.6). ADMIN_USER / ADMIN_PASS /
      // UNIT_PRICE come from that file; PORT below always wins over
      // whatever is set there.
      node_args: [`--env-file=${ENV_PATH}`],
      env: {
        NODE_ENV: "production",
        PORT: 4054,
      },
      instances: 1,
      // Order writes are serialized by an in-process queue (see
      // backend/src/lib/store.ts) — safe only with a single worker process.
      exec_mode: "fork",
      autorestart: true,
      watch: false,
    },
  ],
};
