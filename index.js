function animate(){
    window.addEventListener("load", ()=>{
        const animation=document.querySelector(".preloader")
        setTimeout(()=>{
            animation.classList.add("endsAnimate")
        },3000);
        const animationloadbox=document.querySelector(".pp")
        const animationTitle=document.querySelector(".title1")
        const subtitle=document.querySelector(".subtitle1")
        setTimeout(()=>{
            animationloadbox.classList.add("swiperslideAnimation")
            animationTitle.classList.add("titleAnimation")
            subtitle.classList.add("titleAnimation2")
        },3500);
            const observer=new IntersectionObserver((entries)=>{
        entries.forEach((entry)=>{
            if(entry.isIntersecting){
                entry.target.classList.add("view")
                entry.target.classList.remove("noview")
            }
            else{
                entry.target.classList.add("noview")
                entry.target.classList.remove("view")
            }
        });
        const menubtn=document.querySelector(".menu")
        menubtn.addEventListener("click", ()=>{
            const nav=document.querySelector("ul")
            nav.classList.toggle("ouvrirMenu")
        })

        
    })
    const boxs=document.querySelectorAll(".ScrollAnimate")
    boxs.forEach(box =>observer.observe(box))

 
    })
}
animate()
function swiperHeader(){
    var swiper = new Swiper(".mySwiper", {
      speed: 600,
      parallax: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
}
swiperHeader();



 