import fs from "fs/promises";

const LOG_DIR = "reports";
const LOG_FILE = `${LOG_DIR}/requests.log`;

// Creamos carpeta si no existe (sin romper si falla)
fs.mkdir(LOG_DIR, { recursive: true }).catch(() => {});

const reportMiddleware = (req, res, next) => {
  const entry = {
    time: new Date().toISOString(),
    method: req.method,
    url: req.originalUrl,
  };

  console.log(`[REPORT] ${entry.time} ${entry.method} ${entry.url}`);

  // Guardado “best effort”
  fs.appendFile(LOG_FILE, `${JSON.stringify(entry)}\n`).catch(() => {});

  next();
};

export default reportMiddleware;
