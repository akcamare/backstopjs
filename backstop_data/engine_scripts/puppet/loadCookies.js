const fs = require('fs');
const path = require('path');

module.exports = async (page, scenario) => {
  const cookiePath = path.join(__dirname, '..', 'cookies.json');
  if (fs.existsSync(cookiePath)) {
    const cookies = JSON.parse(fs.readFileSync(cookiePath));
    for (const cookie of cookies) {
      await page.setCookie(cookie);
    }
  }
};
