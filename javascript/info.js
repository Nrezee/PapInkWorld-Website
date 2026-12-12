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

const fond_videoo = window.document.querySelector(".background-video-fhd video")
let temp_videoo = ''

function ChangerVideoo(){
    const width = window.innerWidth
    const height = window.innerHeight

    if (width == 1080 && height == 1920){
        temp_videoo = '../assets/Info/fondvideo_blanc_mobile_FHD.mp4'
    }
    else if (width == 1920 && height == 1080) {
        temp_videoo = '../assets/Info/fondvideo_blanc_FHD.mp4'
    }
    else if (width <= 1080 && height != 3840 && height != 2160){
        temp_videoo = '../assets/Info/fondvideo_blanc_mobile_FHD.mp4'
    }
    else if (width <= 1080 && height == 2560){
        temp_videoo = '../assets/Info/fondvideo_blanc_mobile_QHD.mp4'
    }
    else if (width == 1440 && height == 2560){
        temp_videoo = '../assets/Info/fondvideo_blanc_mobile_QHD.mp4'
    }
    else if (width <= 1440 && height == 1440){
        temp_videoo = '../assets/Info/fondvideo_blanc_mobile_QHD.mp4'
    }
    else if (width == 2560 && height <= 1440){
        temp_videoo = '../assets/Info/fondvideo_blanc_QHD.mp4'
    }
    else if (width == 2560 && height >= 1440){
        temp_videoo = '../assets/Info/fondvideo_blanc_QHD.mp4'
    }
    else if (width <= 1080 && height == 3840){
        temp_videoo = '../assets/Info/fondvideo_blanc_mobile_UHD.mp4'
    }
    else if (width >= 1120 && width <= 2559 && height == 2160){
        temp_videoo = '../assets/Info/fondvideo_blanc_mobile_UHD.mp4'
    }
    else if (width >= 980 && width <= 1119 && height == 2160){
        temp_videoo = '../assets/Info/fondvideo_blanc_mobile_UHD.mp4'
    }
    else if ( width <= 979 && height == 2160){
        temp_videoo = '../assets/Info/fondvideo_blanc_mobile_UHD.mp4'
    }
    else if (width == 3840){
        temp_videoo = '../assets/Info/fondvideo_blanc_UHD.mp4'
    }
    else if (width == 2160 && height == 3840){
        temp_videoo = '../assets/Info/fondvideo_blanc_mobile_UHD.mp4'
    }
    else{
        temp_videoo = '../assets/Info/fondvideo_blanc_FHD.mp4'
    }

    if (fond_videoo.getAttribute('src') !== temp_videoo){
        fond_videoo.src = temp_videoo
    }
}

ChangerVideoo()
window.addEventListener('resize', ChangerVideoo)