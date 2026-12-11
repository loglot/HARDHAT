
var start=document.getElementById("exec")
var stopp=document.getElementById("execun")
var HAHAINS=document.getElementById("execinHAHA")
function install(){
//   window.electronAPI.write(path.value,"test file")
    console.log(path.value)
    const installer=releases[release]
    window.electronAPI.exec(['./SH/install2.x.sh', [
        installer.assets[0].browser_download_url, 
        './'+installer.assets[0].name,
        path.value,
        versionNumber(release)
    ]])
    // start.style.display="none"
}
function uninstall(){
    window.electronAPI.exec(['./SH/uninstall.sh', [
        path.value
    ]])
}
function update(){
    console.log(hahapath.assets[0].browser_download_url)
    window.electronAPI.exec(['./SH/updateHAHA.sh', [
        hahapath.assets[0].browser_download_url,
        './'+hahapath.assets[0].name,
    ]])

}
start.addEventListener("click",(e)=>{
    install()
})
stopp.addEventListener("click",(e)=>{
    uninstall()
})
HAHAINS.addEventListener("click", (e)=>{
    update()
})