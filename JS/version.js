
var releases
var verSel=document.getElementById("versions")
var depricated=document.getElementById("depricated")
var unsupported=document.getElementById("unsupported")
var curver="0.0.0"
var hahapath
async function ver(){
    try{
        const versions = await fetch("https://api.github.com/repos/FEZModding/HAT/releases")
        if(!versions.ok){
            throw new Error("Could Not Fetch Versions")
        }else{
            var list= await versions.json()
            releases=list
            // console.log(list)
            verSel.innerHTML=''
            var makeVer=(ver, i)=>{
                verSel.appendChild(
                    new Option(ver,i)
                )
            }

            for(let i = 0; i<list.length;i++){
                if (i==0){
                    makeVer("Latest ("+versionNumber(0)+")",0)
                }else{
                    makeVer(versionNumber(i),i)
                }
            }
            verSel.selectedIndex=0
        }
        start.style.display="inline-block"
    }catch(err){
        echo("-error")
        echo("-title-|-Could Not Connect To github.com")
        echo("Could Not Connect To github.com")
            verSel.innerHTML=''
                verSel.appendChild(
                    new Option("Failed",0)
                )
    }
}
async function HAHAver(){
    try{
        const versions = await fetch("https://api.github.com/repos/loglot/HARDHAT/releases")
        if(!versions.ok){
            throw new Error("Could Not Fetch Versions")
        }else{
            var list= await versions.json()
            var release=list[0]
            if(compareVer(getver(release),HAHAVer,false)){
                hahapath=release
                echo("-title-|-New HARDHAT Version Available")
                echo("New HARDHAT Version Available")
                HAHAINS.style.display="block"
            }else{
                echo("New HARDHAT Version Not Available")

            }
        }
        start.style.display="inline-block"
    }catch(err){
        console.warn(err)
        echo("-error")
        echo("-title-|-Could Not Connect To github.com")
        echo("Could Not Connect To github.com")
    }
}
function versionNumber(i){
    return (getver(releases[i]))
}
function getver(i){
    return (i.html_url.split("/").pop())
}
function compareVer(ver1, ver2,eq=true){
    if(ver1=="continuous" || ver1.split("(")[0]=="Latest "){
        return true
    }
    const split = [ver1.split("."),ver2.split("."),[]]
    for(let i in split){
        for (let x in split[i]){
            split[i][x]=parseInt(split[i][x].replace("v",""))
        }
    }
    for (let i in split[0]){
        console.log(split[0],split[1])
        if(split[0][i]>split[1][i]){
            return true
        }else if(split[0][i]==split[1][i]){

        }else{
            return false
        }
    }
    return eq
}
verSel.addEventListener("change",(e)=>{
    var release=e.target.value
    console.log(release+" "+versionNumber(release))
    var ver=versionNumber(Math.max(release,1))

    const dep = !compareVer(ver, "3.0.0")
    const uns = !compareVer(ver, "2.0.0")
    console.log(dep, uns)
    depricated.style.display= dep ? "block" : "none"
    unsupported.style.display= uns ? "block" : "none"
    start.style.display= !uns ? "inline-block" : "none"
})