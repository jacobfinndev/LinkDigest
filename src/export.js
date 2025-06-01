const { writeFileSync } = require('fs');
function exportAsJSON(items, toPath) {
  writeFileSync(toPath, JSON.stringify(items, null, 2));
}
module.exports = { exportAsJSON };
