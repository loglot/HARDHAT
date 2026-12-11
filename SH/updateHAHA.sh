#!/bin/bash


command_not_found_handle() {
    return 127
}
home=~/.hardhat/
echo
echo $home
echo
echo


check=1
    missdeps=()

    unzip -h
    if [ $? -eq 127 ]; then
        missdeps+=("unzip")
        check=0
    fi
if [ $check = 1 ]; then

    echo  "-clear"
    echo  "-start"
    echo  "-title-|-Downloading HARDHAT"
        wget -P $home/installers/ $1
        # chmod +x $home/installers/$2
    echo  "-title-|-Moving Some Stuff"
        mv $home/installers/$2 $home/installers/HARDHAT.zip
        pwd
        cd ..
        rm -r ./hardhat-linux-x64
        rm ./HARDHAT.sh
    echo  "-title-|-Unzipping"
        unzip $home/installers/HARDHAT.zip
        mv HARDHAT-Linux-x64/* ./
        rm -r HARDHAT-Linux-x64
        echo
        echo
    sleep .5
    # if [ "$3" = "Auto Detect" ]; then
    #     yes | $home/$2-$4
    # else

    echo "-title-|-Closing in 3"
    sleep 1
    echo "-title-|-Closing in 2"
    sleep 1
    echo "-title-|-Closing in 1"
    sleep 1
    echo "-restart"
else
    echo "!! DEPENDANCIES NOT FOUND !! Please install ${missdeps[@]} "
    echo  "-title-|-Missing Dependancies: ${missdeps[@]}"
    echo  "-error"
fi