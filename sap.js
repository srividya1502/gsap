gsap.from(".main *",{
    duration:2,
    delay:1,
    opacity:0,
    x:40,
    y:-30,
    stagger:0.5,
})
gsap.from(".part1>h1",{
    duration:2,
    delay:2,
    opacity:0,
    scale:0.5,
    rotate:-240,
    color:"green",
})

gsap.from(".part2>div",{
    x:400,
    duration:2,
    delay:2,
    opacity:0,
    scale:0.5,
    scrollTrigger:".part2>div",
    repeat:-1,
})