const { chromium } = require('playwright');
(async () => {
  for (const opts of [{}, { channel: 'chrome' }]) {
    try {
      const b = await chromium.launch(opts);
      console.log('ok', JSON.stringify(opts), b.version());
      await b.close();
    } catch (e) { console.log('fail', JSON.stringify(opts), e.message.split('\n')[0]); }
  }
})();
