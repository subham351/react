// let tl=gsap.timeline()

// gsap.from("nav",{
//     // rotate:10,
//     y:-90,
//     duration:1,
//     delay:1,
//     scrollTrigger:"nav"
// })

// gsap.from(".round", {
//     scale: 0,
//     duration: 3,
//     // delay:1,
//     scrollTrigger: {
//         trigger: ".round",
//         scroller:"body",
//         markers:true,
//         start:"top 60%",
//         end:"top 30%",
//         scrub:5
//     },
//     rotate: 720
// })

gsap.to(".page2 .img",{
    width:"100%",
    duration:1,
    scrollTrigger:{
        trigger:".page2",
        scroller:"body",
        markers:true,
        start:"top 0",
        end:"top -100%",
        pin:true,
        scrub:true
    }
})
