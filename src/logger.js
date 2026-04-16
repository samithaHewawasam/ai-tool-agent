function timestamp() {
  return new Date().toISOString();
}

export const logger = {
  info: (msg, data = null) => {
    console.log(`[INFO ${timestamp()}] ${msg}`);
    if (data) console.log(JSON.stringify(data, null, 2));
  },

  warn: (msg, data = null) => {
    console.log(`[WARN ${timestamp()}] ${msg}`);
    if (data) console.log(JSON.stringify(data, null, 2));
  },

  error: (msg, data = null) => {
    console.log(`[ERROR ${timestamp()}] ${msg}`);
    if (data) console.log(JSON.stringify(data, null, 2));
  },

  step: (step, msg, data = null) => {
    console.log(`\n=== STEP ${step}: ${msg} ===`);
    if (data) console.log(JSON.stringify(data, null, 2));
  }
};