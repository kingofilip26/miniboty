const fullImgBox = document.getElementById("fullImgBox");
const fullImg = document.getElementById("fullImg");

function openFullImg(picture){
    fullImgBox.style.display = "flex";
    fullImg.src = picture;
}

function closeFullImg(){
    fullImgBox.style.display = "none";
};


const swiper = new Swiper('.swiper', {

    // Optional parameters
    direction: 'horizontal',
    loop: true,
    slidesPerView: 1,
    centeredSlides: false,
    spaceBetween: 30,
    
    breakpoints:{
        768:{
            slidesPerView:2,
            centeredSlides: false,
        },
        1024:{
            slidesPerView:3,
            centeredSlides: false,
        }
    },
    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  
    // Navigation arrows
   
  
    // And if we need scrollbar
    scrollbar: {
      el: '.swiper-scrollbar',
    },
    autoplay:{
        delay:1200,
        disableOnInteraction: false,
        
     }
  });


function aktulizujOteviraciDobu(){
    const statusDiv = document.getElementById("status-otevreno");
    if(!statusDiv) return;

    const ted = new Date();
    const den = ted.getDay(); // 0 = Neděle, 1 = Pondělí,...,6 = Sobota;
    const hodina = ted.getHours();

    //Nastavení: Pondělí (1) až Pátek (5), od 8 do 18 hodin
    const jeVsedniDen = den>=1 && den<5;
    const jeOtevreno = hodina >=8 && hodina<18;

    if(jeOtevreno){
        statusDiv.innerHTML = `<span class="tecka tecka--zelena"></span> Právě máme otevřeno - stavte se!`;
        statusDiv.style.color = "rgb(35,223,35)";
    }
    else{
        statusDiv.innerHTML = `<span class="tecka tecka--cervena"></span> Aktuálně máme zavřeno`;
        statusDiv.style.color = "#ff4a4a";
    }
}
aktulizujOteviraciDobu();



/*FAQ - HLADKÉ OTEVÍRÁNÍ*/

document.querySelectorAll(".faq-question").forEach(button =>{
    button.addEventListener("click",()=>{
        const faqItem = button.parentElement;
        const answer = faqItem.querySelector(".faq-answer");

        //pokud je otevřená zavři ji
        if(faqItem.classList.contains("active")){
            faqItem.classList.remove("active");
            answer.style.maxHeight = null;
        }
        else{
            document.querySelectorAll(".faq-item").forEach(item =>{
                item.classList.remove("active");
                item.querySelector(".faq-answer").style.maxHeight = null;

            });

            faqItem.classList.add("active");
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});


const header = document.getElementById("header");
const cerne = document.querySelectorAll(".cerne");
const nahoru = document.querySelector(".nahoru");
const scroll = ()=>{
    if(window.scrollY>50){
        header.classList.add("scroll");
       
        nahoru.classList.add("display");
    }
    else{
        header.classList.remove("scroll");
        
        nahoru.classList.remove("display")
    }
};

window.addEventListener("scroll",scroll);


const sections = document.querySelectorAll(".sekce");

const callback = (entries,observer)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add("animation");
            observer.unobserve(entry.target);

        }
    })
};

const observer = new IntersectionObserver(callback);

sections.forEach((sekce)=>{
    observer.observe(sekce)
});

const input = document.querySelector(".hamburgerInput");
const zruseni = document.querySelector(".zruseni");
const hamburgerMenu = document.querySelector(".hamburgerMenu");
const linky = document.querySelectorAll(".hamburger-link")

input.addEventListener("click",()=>{
    hamburgerMenu.classList.toggle("active");
    
});

zruseni.addEventListener("click",()=>{
    hamburgerMenu.classList.toggle("active");
});

linky.forEach((item)=>{
    item.addEventListener("click",()=>{
        hamburgerMenu.classList.toggle("active");
    })
})