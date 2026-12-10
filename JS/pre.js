
function echo(text){
    window.electronAPI.exec(["./SH/echo.sh",[text]])
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
var set={
    redmotion:false,
    perform:false
}
var page="ins"