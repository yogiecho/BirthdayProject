console.log("SCRIPT BARU AKTIF");


const landing = document.getElementById("landing");
const openBtn = document.getElementById("openBtn");

const envelopeScreen =
document.getElementById("envelopeScreen");

const envelope =
document.getElementById("envelope");

const letter =
document.getElementById("letter");

const wrapper =
document.getElementById("letterWrapper");

const secret =
document.getElementById("secretEnding");

const secretText =
document.getElementById("secretText");

const secretBtn =
document.getElementById("secretBtn");

let secretStep = 0;

const endingMessage =
document.getElementById("endingMessage");



/*
=========================
BUKA HADIAH
=========================
*/


const music = document.getElementById("music");



openBtn.onclick = function(){

    console.log("TOMBOL HADIAH DIKLIK");


    landing.style.display="none";


    envelopeScreen.style.display="flex";


    


};



let letterOpened = false;
let letterReady = false;



/*
=========================
BUKA AMPLOP
=========================
*/


const seal =
document.getElementById("seal");


seal.onclick = function(e){

    e.stopPropagation();

    if(letterReady) return;

    console.log("SEAL DIKLIK");

    // buka flap
    envelope.classList.add("open");

    // naikkan surat
    setTimeout(()=>{

        wrapper.classList.add("out");

    },500);

    // surat sudah siap diklik
    setTimeout(()=>{

        letterReady = true;

        console.log("SURAT SUDAH KELUAR");

    },1500);

};




/*
=========================
BUKA SURAT
=========================
*/


letter.onclick=function(e){

    if(letterOpened) return;

    letterOpened=true;

    e.stopPropagation();


    if(!letterReady){

        console.log("SURAT BELUM KELUAR");

        return;

    }


    console.log("SURAT DIKLIK");


    // MULAI MUSIK SAAT SURAT BESAR
    music.volume = 0;

    music.currentTime = 25.16;
    
    music.play().then(()=>{

        // Tampilkan tag musik
        const musicTag = document.getElementById("musicTag");

        musicTag.classList.add("show");

        

        // Fade in volume
        let vol = 0;

        let fadeMusic = setInterval(()=>{

            vol += 0.05;

            if(vol >= 0.5){

                vol = 0.5;

                clearInterval(fadeMusic);

            }

            music.volume = vol;

        },200);

    }).catch(()=>{

        console.log("Musik gagal diputar");

    });

    wrapper.classList.add("fly");

    

    setTimeout(()=>{

        letter.classList.add("opened");

        


        console.log("ISI SURAT MUNCUL");


        setTimeout(()=>{


            const text1 =
            document.getElementById("typingText");


            const text2 =
            document.getElementById("typingText2");

            const text3 =
            document.getElementById("typingText3");


            const text4 =
            document.getElementById("typingText4");

            const text5 =
            document.getElementById("typingText5");


            typeWriter(text1,45,()=>{

                setTimeout(()=>{

                    typeWriter(text2,45,()=>{


                        setTimeout(()=>{


                            typeWriter(text3,45,()=>{


                                setTimeout(()=>{


                                    typeWriter(text4,45,()=>{


                                        setTimeout(()=>{


                                            typeWriter(text5,45,()=>{


                                                console.log("PARAGRAF TERAKHIR SELESAI");
                                                
                                                createHeart();

                                                createConfetti();

                                                setTimeout(()=>{


                                                    const gallery =
                                                    document.getElementById("gallery");


                                                    gallery.classList.add("show");

                                                    showGallery();

                                                    
                                                    console.log("GALLERY MUNCUL");


                                                },1000);


                                            });

                                        },700);


                                    });


                                },700);


                            });


                        },700);


                    });


                },700);


            });


            },1000);

    },1200);


};



// ==============================
// HATI TERBANG
// ==============================

function createHeart(){

    for(let i=0;i<20;i++){

        let heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";

        heart.style.left =
        (45 + Math.random()*10)+"%";

        heart.style.top =
        (45 + Math.random()*10)+"%";

        heart.style.fontSize =
        (30 + Math.random()*20)+"px";

        heart.style.pointerEvents="none";

        document.body.appendChild(heart);


        // arah terbang acak
        const x =
        (Math.random()-0.5)*500;

        const y =
        -(250 + Math.random()*350);

        const rotate =
        (Math.random()-0.5)*720;


        heart.animate([

            {
                transform:"translate(0,0) scale(1)",
                opacity:1
            },

            {
                transform:
                `translate(${x}px,${y}px)
                 rotate(${rotate}deg)
                 scale(1.5)`,

                opacity:0
            }

        ],{

            duration:
            1800 + Math.random()*1200,

            easing:"ease-out",

            fill:"forwards"

        });


        setTimeout(()=>{

            heart.remove();

        },3200);

    }

}

// ==============================
// AUTO LOAD GALLERY
// ==============================

function loadGallery(){

    const gallery = document.getElementById("gallery");

    if(!gallery) return;


    for(let i = 1; i <= 130; i++){

        let img = document.createElement("img");

        img.src = `./img/${i}.jpg`;

        img.draggable = false;

        img.loading = "lazy";


        img.onerror = ()=>{

            img.remove();

        };


        gallery.appendChild(img);


    }


}

document.querySelectorAll(".photo img, .gallery img").forEach(img=>{

    img.draggable = false;

});




loadGallery();

function showGallery(){

    const images =
    document.querySelectorAll("#gallery img");

    images.forEach((img,index)=>{

        setTimeout(()=>{

            img.classList.add("show");

            if(index===images.length-1){

                setTimeout(()=>{

                    endingMessage.classList.add("show");

                },1200);

            }

        },index*350);

    });

    setTimeout(()=>{

        secret.classList.add("show");

    },images.length*350+1500);

} 

// ==============================
// SECRET ENDING
// ==============================

const flowerScene =
document.getElementById("flowerScene");

secretBtn.onclick=function(){

    secretStep++;

    switch(secretStep){

        case 1:

        secretBtn.style.display="none";

        secretText.dataset.text=
`Kalau adek udah sampai sini...
Berarti adek bener-bener baca semuanya.
Makasih ya sayang ❤️
pesan utamanya JANGAN SUSAH KALAU DISURUH MAKAN
inget kesehatan
udah kalau makan dikit, sehari juga bisa ga makan`;

        typeWriter(secretText,40,()=>{

            secretBtn.innerHTML="Masih ada...";
            secretBtn.style.display="inline-block";

        });

        break;


        case 2:

        secretBtn.style.display="none";

        secretText.dataset.text=
`Sebenernya...
Hadiah ini bukan cuma hadiah ulang tahun.
Mas pengen bikin sesuatu
yang suatu saat nanti
bisa adek buka lagi.`;

        typeWriter(secretText,40,()=>{

            secretBtn.innerHTML="Lanjut ya...";
            secretBtn.style.display="inline-block";

        });

        break;


        case 3:

        secretBtn.style.display="none";

        secretText.dataset.text=
`Adek kan pernah bilang...

"Sayang banget Bunganya loh udah layu, udah jadi fosil."

Nah...
Kita simpan di sini aja ya.
Biar tetap awet.
Kalau suatu saat nanti
adek pengen lihat lagi...
tinggal buka hadiah ini. 🌹`;

        typeWriter(secretText,40,()=>{

            secretBtn.innerHTML="🌹 Lihat Bunganya";
            secretBtn.style.display="inline-block";

        });

        break;


        case 4:

            
            // Munculkan scene bunga
            

            flowerScene.classList.add("show");

            // Efek hati & confetti
            createHeart();
            createConfetti();

            secretStep = 3;
            
            break;
    }

};






// ==============================
// TYPEWRITER
// ==============================


function typeWriter(element, speed=45, callback){


    const text = element.dataset.text;


    element.innerHTML="";


    let i=0;


    const cursor =
    document.createElement("span");


    cursor.className="typing-cursor";


    element.appendChild(cursor);



    function typing(){


        if(i < text.length){


            cursor.before(
                text.charAt(i)
            );


            i++;


            setTimeout(
                typing,
                speed
            );


        }else{


            setTimeout(()=>{

                cursor.remove();


                if(callback){

                    callback();

                }

            },500);


        }


    }


    typing();


}

/// PHOTO PREVIEW ///

const preview =
document.getElementById("photoPreview");

const previewImg =
document.getElementById("previewImg");

document.addEventListener("click", function(e){

    if(
        e.target.matches(".photo img, .gallery img")
    ){

        preview.style.display = "flex";
        previewImg.src = e.target.src;

    }

});

preview.onclick = function(){

    preview.style.display = "none";

};

document.getElementById("closePreview").onclick = function(e){

    e.stopPropagation();

    preview.style.display = "none";

};

const closeFlower =
document.getElementById("closeFlower");

closeFlower.onclick = function(e){

    e.stopPropagation();

    flowerScene.classList.remove("show");

    secretBtn.innerHTML = "🌹 Lihat Bunganya";
    secretBtn.style.display = "inline-block";

};

/// CONFETTI ///


function createConfetti(){


    const box =
    document.getElementById("confetti");


    for(let i=0;i<120;i++){


        let piece =
        document.createElement("span");


        piece.style.position="absolute";

        piece.style.left =
        Math.random()*100+"vw";


        piece.style.top="-20px";


        const size = 6 + Math.random()*8;

        piece.style.width = size + "px";
        piece.style.height = (size*2) + "px";

        piece.style.borderRadius =
        Math.random()>0.7 ? "50%" : "2px";


        piece.style.background =
        [
        "#ff6b9d",
        "#ffd166",
        "#06d6a0",
        "#118ab2",
        "#ffffff"
        ]
        [
        Math.floor(Math.random()*5)
        ];


        piece.style.transform =
        `rotate(${Math.random()*360}deg)`;


        piece.style.animation =
        `fall ${2+Math.random()*3}s linear`;


        box.appendChild(piece);



        setTimeout(()=>{

            piece.remove();

        },5000);


    }


}

// ==============================
// MUSIC PROGRESS
// ==============================

const progress =
document.getElementById("musicProgress");

music.addEventListener("timeupdate",()=>{

    if(!music.duration) return;

    const percent =
    (music.currentTime / music.duration) * 100;

    progress.style.width = percent + "%";

});