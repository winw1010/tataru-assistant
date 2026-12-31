'use strict';

// electron modules
const { BrowserWindow, screen } = require('electron');

// config module
const configModule = require('./config-module');

// chat code module
const chatCodeModule = require('./chat-code-module');

// file module
const fileModule = require('./file-module');

// window id list
const windowIdList = {};

// set window
function setWindow(windowName, windowId) {
  windowIdList[windowName] = windowId;
}

// get window
function getWindow(windowName) {
  const windowId = windowIdList[windowName];
  return BrowserWindow.fromId(windowId);
}

// create window
function createWindow(windowName, data = null) {
  try {
    // get config
    const config = configModule.getConfig();

    // get size
    const windowSize = getWindowSize(windowName, config);

    // set size to config
    if (windowName === 'index') {
      config.indexWindow.x = windowSize.x;
      config.indexWindow.y = windowSize.y;
      config.indexWindow.width = windowSize.width;
      config.indexWindow.height = windowSize.height;
      configModule.setConfig(config);
    } else if (windowName === 'capture') {
      config.captureWindow.x = windowSize.x;
      config.captureWindow.y = windowSize.y;
      config.captureWindow.width = windowSize.width;
      config.captureWindow.height = windowSize.height;
      configModule.setConfig(config);
    }

    // create new window
    const appWindow = new BrowserWindow({
      ...windowSize,
      show: false,
      frame: false,
      transparent: true,
      fullscreenable: false,
      webPreferences: {
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        preload: fileModule.getAppPath(`src/html/${windowName}.js`),
      },
    });

    // save window id
    setWindow(windowName, appWindow.id);

    // load html
    appWindow.loadFile(fileModule.getAppPath(`src/html/${windowName}.html`));

    // set always on top
    appWindow.setAlwaysOnTop(true, 'screen-saver');

    // set minimizable
    appWindow.setMinimizable(false);

    // show window
    appWindow.on('ready-to-show', () => {
      appWindow.show();
    });

    // did-finish-load
    appWindow.webContents.on('did-finish-load', () => {
      // send data
      if (data) {
        appWindow.webContents.send('send-data', data);
      }
    });

    // set event
    switch (windowName) {
      case 'index':
        // set mouse out check interval
        setInterval(() => {
          try {
            const config = configModule.getConfig();
            const cursorScreenPoint = screen.getCursorScreenPoint();
            const windowBounds = appWindow.getContentBounds();
            const isMouseOut =
              cursorScreenPoint.x < windowBounds.x ||
              cursorScreenPoint.x > windowBounds.x + windowBounds.width ||
              cursorScreenPoint.y < windowBounds.y ||
              cursorScreenPoint.y > windowBounds.y + windowBounds.height;

            appWindow.webContents.send('hide-button', { isMouseOut, hideButton: config.indexWindow.hideButton });
          } catch (error) {
            error;
          }
        }, 100);

        // set resize event
        appWindow.on('resize', () => {
          // save position
          const config = configModule.getConfig();
          const bounds = appWindow.getContentBounds();
          config.indexWindow.x = bounds.x;
          config.indexWindow.y = bounds.y;
          config.indexWindow.width = bounds.width;
          config.indexWindow.height = bounds.height;
          configModule.setConfig(config);
        });

        // set close event
        appWindow.on('close', () => {
          // save position
          const config = configModule.getConfig();
          const bounds = appWindow.getContentBounds();
          config.indexWindow.x = bounds.x;
          config.indexWindow.y = bounds.y;
          config.indexWindow.width = bounds.width;
          config.indexWindow.height = bounds.height;
          configModule.setConfig(config);

          // save config
          configModule.saveConfig();

          // save chat code
          chatCodeModule.saveChatCode();
        });
        break;

      case 'capture':
        // set resize event
        appWindow.on('resize', () => {
          // save position
          const config = configModule.getConfig();
          const bounds = appWindow.getContentBounds();
          config.captureWindow.x = bounds.x;
          config.captureWindow.y = bounds.y;
          config.captureWindow.width = bounds.width;
          config.captureWindow.height = bounds.height;
          configModule.setConfig(config);
        });

        // set close event
        appWindow.on('close', () => {
          // save position
          const config = configModule.getConfig();
          const bounds = appWindow.getContentBounds();
          config.captureWindow.x = bounds.x;
          config.captureWindow.y = bounds.y;
          config.captureWindow.width = bounds.width;
          config.captureWindow.height = bounds.height;
          configModule.setConfig(config);

          // save config
          configModule.saveConfig();
        });
        break;

      default:
        break;
    }
  } catch (error) {
    console.log(error);
  }
}

// get window size
function getWindowSize(windowName, config) {
  // default value
  const boundsDefault = {
    x: 0,
    y: 0,
    width: 300,
    height: 400,
    minWidth: 1,
    minHeight: 1,
  };

  const bounds = {
    x: boundsDefault.x,
    y: boundsDefault.y,
    width: boundsDefault.width,
    height: boundsDefault.height,
    minWidth: boundsDefault.minWidth,
    minHeight: boundsDefault.minHeight,
  };

  // get display bounds nearest cursor
  const displayBounds = screen.getDisplayNearestPoint(screen.getCursorScreenPoint()).bounds;
  const displaySizeRate = displayBounds.width >= 1920 ? 0.9 : 1;
  const displayLength = displayBounds.width > displayBounds.height ? Math.min(parseInt((displayBounds.height * 16) / 9), displayBounds.width) * displaySizeRate : displayBounds.width * displaySizeRate;

  switch (windowName) {
    case 'index':
      {
        const indexBounds = config.indexWindow;

        // first time
        if (boundsValidCheck(indexBounds)) {
          bounds.x = displayBounds.x + parseInt(displayBounds.width * 0.7);
          bounds.y = displayBounds.y + parseInt(displayBounds.height * 0.2);
          bounds.width = parseInt(displayLength * 0.16);
          bounds.height = parseInt(displayLength * 0.32);
        } else {
          bounds.x = indexBounds.x;
          bounds.y = indexBounds.y;
          bounds.width = indexBounds.width;
          bounds.height = indexBounds.height;
        }

        if (config.indexWindow.minSize) {
          bounds.minWidth = 200;
          bounds.minHeight = 200;
          boundsSizeCheck(bounds);
        }
      }
      break;

    case 'capture':
      {
        const captureBounds = config.captureWindow;

        // first time
        if (boundsValidCheck(captureBounds)) {
          bounds.x = displayBounds.x + parseInt(displayBounds.width * 0.3);
          bounds.y = displayBounds.y + parseInt(displayBounds.height * 0.6);
          bounds.width = parseInt(displayLength * 0.5);
          bounds.height = parseInt(displayLength * 0.19);
        } else {
          bounds.x = captureBounds.x;
          bounds.y = captureBounds.y;
          bounds.width = captureBounds.width;
          bounds.height = captureBounds.height;
        }

        if (config.indexWindow.minSize) {
          bounds.minWidth = parseInt(displayLength * 0.5);
          bounds.minHeight = 200;
          boundsSizeCheck(bounds);
        }
      }
      break;

    case 'capture-edit':
      {
        const indexBounds = getWindow('index').getContentBounds();
        bounds.width = parseInt(displayLength * 0.6);
        bounds.height = parseInt(displayLength * 0.3);
        bounds.minWidth = bounds.width;
        bounds.minHeight = bounds.height;
        getNearPosition(displayBounds, indexBounds, bounds);
      }
      break;

    case 'config':
      {
        const indexBounds = getWindow('index').getContentBounds();
        bounds.width = parseInt(displayLength * 0.26);
        bounds.height = parseInt(displayLength * 0.47);
        bounds.minWidth = bounds.width;
        bounds.minHeight = bounds.height;
        getNearPosition(displayBounds, indexBounds, bounds);
      }
      break;

    case 'dictionary':
      {
        const indexBounds = getWindow('index').getContentBounds();
        bounds.width = parseInt(displayLength * 0.27);
        bounds.height = parseInt(displayLength * 0.4);
        bounds.minWidth = bounds.width;
        bounds.minHeight = bounds.height;
        getNearPosition(displayBounds, indexBounds, bounds);
      }
      break;

    case 'edit':
      {
        const indexBounds = getWindow('index').getContentBounds();
        bounds.width = parseInt(displayLength * 0.3);
        bounds.height = parseInt(displayLength * 0.45);
        bounds.minWidth = bounds.width;
        bounds.minHeight = bounds.height;
        getNearPosition(displayBounds, indexBounds, bounds);
      }
      break;

    case 'custom':
      {
        const indexBounds = getWindow('index').getContentBounds();
        bounds.width = parseInt(displayLength * 0.4);
        bounds.height = parseInt(displayLength * 0.4);
        bounds.minWidth = bounds.width;
        bounds.minHeight = bounds.height;
        getNearPosition(displayBounds, indexBounds, bounds);
      }
      break;

    case 'read-log':
      {
        const indexBounds = getWindow('index').getContentBounds();
        bounds.width = parseInt(displayLength * 0.25);
        bounds.height = parseInt(displayLength * 0.15);
        bounds.minWidth = bounds.width;
        bounds.minHeight = bounds.height;
        getNearPosition(displayBounds, indexBounds, bounds);
      }
      break;

    default:
      break;
  }

  Object.getOwnPropertyNames(boundsDefault).forEach((value) => {
    try {
      bounds[value] = parseInt(bounds[value]);
    } catch (error) {
      error;
      bounds[value] = boundsDefault[value];
    }
  });

  return boundsPositionCheck(bounds);
}

// bounds size check
function boundsSizeCheck(bounds) {
  if (bounds.width < bounds.minWidth) bounds.width = bounds.minWidth;
  if (bounds.height < bounds.minHeight) bounds.height = bounds.minHeight;
}

// get near position
function getNearPosition(displayBounds, indexBounds, bounds) {
  boundsSizeCheck(bounds);

  bounds.x = indexBounds.x - bounds.width > displayBounds.x ? indexBounds.x - bounds.width : indexBounds.x + indexBounds.width;

  bounds.y = indexBounds.y + bounds.height > displayBounds.y + displayBounds.height ? displayBounds.y + displayBounds.height - bounds.height : indexBounds.y;

  return bounds;
}

// bounds valid check
function boundsValidCheck(bounds) {
  return (bounds.x === -1 && bounds.y === -1 && bounds.width === -1 && bounds.height === -1) || bounds.width <= 100 || bounds.height <= 100;
}

// bounds position check
function boundsPositionCheck(bounds) {
  const point = {
    x: bounds.x + parseInt(bounds.width / 2),
    y: bounds.y + parseInt(bounds.height / 2),
  };

  const nearestBounds = screen.getDisplayNearestPoint(point).bounds;

  if (bounds.width > nearestBounds.width) {
    bounds.width = nearestBounds.width;
  }

  if (bounds.height > nearestBounds.height) {
    bounds.height = nearestBounds.height;
  }

  if (bounds.x < nearestBounds.x) {
    bounds.x = nearestBounds.x;
  } else if (bounds.x > nearestBounds.x + nearestBounds.width - bounds.width) {
    bounds.x = nearestBounds.x + nearestBounds.width - bounds.width;
  }

  if (bounds.y < nearestBounds.y) {
    bounds.y = nearestBounds.y;
  } else if (bounds.y > nearestBounds.y + nearestBounds.height - bounds.height) {
    bounds.y = nearestBounds.y + nearestBounds.height - bounds.height;
  }

  return bounds;
}

// set focusable
function setFocusable(value = true) {
  try {
    getWindow('index').setFocusable(value);
  } catch (error) {
    error;
  }
}

// close window
function closeWindow(windowName) {
  try {
    getWindow(windowName).close();
    return false;
  } catch (error) {
    error;
    return true;
  }
}

// restart window
function restartWindow(windowName, data) {
  try {
    closeWindow(windowName);
  } catch (error) {
    error;
  }
  createWindow(windowName, data);
}

// send
function send(windowName, channel, ...args) {
  try {
    getWindow(windowName).webContents.send(channel, ...args);
  } catch (error) {
    error;
  }
}

// send index
function sendIndex(channel, ...args) {
  send('index', channel, ...args);
}

// for each window
function forEachWindow(callback = () => {}) {
  const windowNames = Object.keys(windowIdList);
  windowNames.forEach((windowName) => {
    try {
      callback(getWindow(windowName));
    } catch (error) {
      error;
    }
  });
}

// open DevTools
function openDevTools() {
  const window = BrowserWindow.getFocusedWindow();

  if (window) {
    if (window.webcontents.isDevToolsOpened()) {
      window.webcontents.closeDevTools();
    } else {
      window.webcontents.openDevTools({ mode: 'detach' });
    }
  }
}

/*
// fix title bar (workaround)
// https://github.com/electron/electron/issues/39959#issuecomment-3146211206
function fixTitleBar(appWindow) {
  const runWorkaround = () => {
    if (appWindow && !appWindow.isDestroyed()) {
      // Pause rendering
      appWindow.webContents.setFrameRate(0);
      const [width, height] = appWindow.getSize();
      appWindow.setSize(width, height + 1);
      process.nextTick(() => {
        if (appWindow && !appWindow.isDestroyed()) {
          appWindow.setSize(width, height);
          appWindow.webContents.setFrameRate(60);
        }
      });
    }
  };

  appWindow.webContents.on('before-input-event', runWorkaround);
  appWindow.webContents.on('focus', runWorkaround);
  appWindow.webContents.on('blur', runWorkaround);
}
*/

// console log
function consoleLog(text) {
  sendIndex('console-log', text);
}

// module exports
module.exports = {
  setWindow,
  getWindow,
  createWindow,
  getWindowSize,
  setFocusable,
  restartWindow,
  closeWindow,
  send,
  sendIndex,
  forEachWindow,
  openDevTools,
  consoleLog,
};
