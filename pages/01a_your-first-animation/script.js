gsap.to(".card", {
  opacity: 1,
  scale: 1,
  duration: 5,
  onComplete:()=>{
    gsap.to(".card", {
        y:-20,
        repeat: -1,
        yoyo: true,
        duration: 0.2,
    });
  }
});

gsap.to(".card", {
  boxShadow: "0 20px 80px oklch(0.7 0.4 40)",
  rotateboxShadow: 360,
  repeat: -1,
  yoyo: true,
  duration: 3,
  ease: "easeInOut",
  });