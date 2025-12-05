// ----------------------------------------------------
// 1. Setup electron-reload at the very top of the file
// ----------------------------------------------------
if (process.env.NODE_ENV === 'development') {
    // __dirname is the path to the directory containing the current script.
    // This tells electron-reload to watch all files in the current directory and subdirectories.
    require('electron-reload')(__dirname, {
        // Specify the path to the Electron executable. 
        // This is often needed if you installed Electron as a devDependency.
        electron: require(`${__dirname}/node_modules/electron`),
        // Optionally, you can set a hard restart if the main process file changes.
        hard: true 
    });
}
// ----------------------------------------------------

const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow = null;

function createWindow() {
  console.log('main: creating window');
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')  // Add this for secure IPC
    }
  });
  const indexPath = path.join(__dirname, 'src', 'index.html');
  console.log('main: loading', indexPath);
  mainWindow.loadFile(indexPath);

  mainWindow.on('closed', () => {
    console.log('main: window closed');
    mainWindow = null;
  });
}

// Create the window when Electron is ready
app.whenReady().then(() => {
  console.log('main: app ready');
  createWindow();

  // On macOS it's common to recreate a window when the dock icon is clicked
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) {
      console.log('main: activating - creating new window');
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', function () {
  console.log('main: window-all-closed');
  if (process.platform !== 'darwin') app.quit();
});