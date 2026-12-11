const { app, BrowserWindow, ipcMain } = require('electron')
const os = require('os')
const fs = require('fs')
const path = require('path')
const { spawn } = require('child_process');
var window
const createWindow = () => {
  const win = new BrowserWindow({
    width: 600,
    height: 279,
    minWidth: 600,
    minHeight: 300,//
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    }
  })

  win.loadFile('index.html')
  window=win

}
function restart(e){
    app.relaunch()
    app.exit()
}
function execute(e,command, log="normal"){
    // console.log(command)
    
    const item=spawn("bash",[command[0],...command[1]] )
    // const item=spawn('wget', ['-v','https://github.com/FEZModding/HAT/releases/download/v2.0.1/HATinstaller-linux-x64'])
    item.stdout.on('data',(e)=>{
        // console.log(e)
        console.log(`${e}`)
        if(log=="normal"){
            window.webContents.send("log",`${e}`)
        }
        if(log=="curl"){
            window.webContents.send("log",`${e}`)
        }
    })
    item.stderr.on('data',(e)=>{
        // console.log(e)
        console.log(`${e}`)
        if(log=="normal"){
            window.webContents.send("log",`${e}`)
        }
        if(log=="curl"){
            window.webContents.send("logc",`${e}`)
        }
    })
    // exec(command, function(error, stdout, stderr){ callback(stdout); });
    
};
function expandHome(inp) {
    if (inp.startsWith('~')) {
        return path.join(os.homedir(), inp.slice(1));
    }
    return inputPath;
}
function write(e,file,content){
    // console.log(file)
    fs.writeFileSync(expandHome(file), content, 'utf-8');
}
app.whenReady().then(() => {
  createWindow()
  ipcMain.on('write', write)
  ipcMain.on('exec', execute)
  ipcMain.on('restart', restart)
    console.log(os.platform())
})