const R2_url = 'https://media.nurezee.com/'
let musicIcon = window.document.querySelector(".fa-solid.fa-volume-xmark")
const music = window.document.querySelector("#info_audio")
let active = false

musicIcon.addEventListener("click", ActiverMusique)


function ActiverMusique() {

    if (!active){
    
        music.play();
        musicIcon.classList.replace("fa-volume-xmark", "fa-volume-low")
        music.volume = 0.2
        active = true;
    }
    else {
        
        music.pause();
        musicIcon.classList.replace("fa-volume-low", "fa-volume-xmark")
        active = false;
    }
};


const fond_video = window.document.querySelector(".background-video-fhd video")
let temp_video = ''

function ChangerVideo(){
    const height = window.innerHeight
    const width = window.innerWidth

    if (width <= 1080 && height != 3840 && height != 2160){
        temp_video = R2_url + 'mobile_fondvideo.mp4'
    }
    else if(width <= 1440 && height == 1440){
        temp_video = R2_url + 'fondvideo_qhd-portrait.mp4'
    }
    else if(width == 2560 && height <= 1440 ){
        temp_video = R2_url + 'fondvideo_qhd.mp4'
    }
    else if(width == 3840){
        temp_video = R2_url + 'fondvideo_uhd.mp4'
    }
    else{
        temp_video = R2_url + 'fondvideo.mp4'
    }
    
    if (fond_video.getAttribute('src') !== temp_video){
        fond_video.src = temp_video;
    }
}

ChangerVideo();
window.addEventListener('resize', ChangerVideo);