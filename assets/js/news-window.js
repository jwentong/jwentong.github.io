(function () {
  'use strict';

  var newsWindow = document.getElementById('news-window');
  var list = newsWindow.querySelector(':scope > ul');

  function sizeWindow() {
    // 消息长度和换行数不同，按第十条的实际底边确定窗口高度。
    // 使用列表坐标计算，滚动到历史消息后重新排版也不会改变显示条数。
    var lastVisibleItem = list.children[Math.min(10, list.children.length) - 1];
    var borders = newsWindow.offsetHeight - newsWindow.clientHeight;
    var height = Math.ceil(lastVisibleItem.getBoundingClientRect().bottom - list.getBoundingClientRect().top + borders);
    var nextHeight = height + 'px';
    if (newsWindow.style.height !== nextHeight) newsWindow.style.height = nextHeight;
  }

  sizeWindow();
  // 观察列表尺寸，以适应屏幕宽度、字体加载以及消息内容变化。
  new ResizeObserver(sizeWindow).observe(list);
  document.fonts.ready.then(sizeWindow);
}());
