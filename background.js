// 点击扩展图标时打开管理页面
chrome.action.onClicked.addListener(async () => {
  // 查找是否已有打开的管理页面
  const tabs = await chrome.tabs.query({
    url: chrome.runtime.getURL('manager.html')
  });
  
  if (tabs.length > 0) {
    // 如果已存在，切换到该标签页
    await chrome.tabs.update(tabs[0].id, { active: true });
    await chrome.windows.update(tabs[0].windowId, { focused: true });
  } else {
    // 否则打开新页面
    await chrome.tabs.create({
      url: chrome.runtime.getURL('manager.html')
    });
  }
});
