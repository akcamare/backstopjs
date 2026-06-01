module.exports = async (page, scenario) => {
  const hoverSelector = scenario.hoverSelector;
  const clickSelector = scenario.clickSelector;
  const keyPressSelector = scenario.keyPressSelector;
  const scrollToSelector = scenario.scrollToSelector;
  const postInteractionWait = scenario.postInteractionWait;

  if (hoverSelector) {
    await page.waitForSelector(hoverSelector);
    await page.hover(hoverSelector);
  }

  if (clickSelector) {
    await page.waitForSelector(clickSelector);
    await page.click(clickSelector);
  }

  if (keyPressSelector) {
    await page.waitForSelector(keyPressSelector.selector);
    await page.type(keyPressSelector.selector, keyPressSelector.string);
  }

  if (scrollToSelector) {
    await page.waitForSelector(scrollToSelector);
    await page.$eval(scrollToSelector, el => el.scrollIntoView());
  }

  if (postInteractionWait) {
    await page.waitForTimeout(postInteractionWait);
  }
};
