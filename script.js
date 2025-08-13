let x = document.getElementById("box1");
    x.addEventListener("mouseenter",function(){
        let rand= Math.floor(Math.random()*100);
        x.innerHTML = `<h1>${rand}</h1>`;
    })
    x.addEventListener("mouseleave",function(){
        
        x.innerHTML ="<h1>1</h1>";
    })




let y = document.getElementById("box2");
clr = "green";
y.addEventListener("mouseenter",function(){
    if(clr=="green"){
        y.style.backgroundColor=clr;
        clr="red";
    }
    else{
        y.style.backgroundColor=clr;
        clr = "green";
    }
    
})

y.addEventListener("mouseleave",function(){
    y.style.backgroundColor="white";
    
})

let z = document.getElementById("box3");
z.addEventListener("mouseenter",function(){
    let rang1 = Math.floor(Math.random()*255);
    let rang2 = Math.floor(Math.random()*255);
    let rang3= Math.floor(Math.random()*255);
    z.style.backgroundColor = `rgb(${rang1},${rang2},${rang3})`;  
})
z.addEventListener("mouseleave",function(){
    let rang = Math.floor(Math.random()*255);
    z.style.backgroundColor = "white"
})

let a = document.getElementById("box4");
a.addEventListener("click",function(){
    let rang1 = Math.floor(Math.random()*255);
    let rang2 = Math.floor(Math.random()*255);
    let rang3= Math.floor(Math.random()*255);
    let rang4 = Math.floor(Math.random()*255);
    let rang5 = Math.floor(Math.random()*255);
    let rang6= Math.floor(Math.random()*255);
    let rang7 = Math.floor(Math.random()*255);
    let rang8 = Math.floor(Math.random()*255);
    let rang9= Math.floor(Math.random()*255);
    x.style.backgroundColor=`rgb(${rang1},${rang2},${rang3})`;
    y.style.backgroundColor=`rgb(${rang4},${rang5},${rang6})`;
    z.style.backgroundColor=`rgb(${rang7},${rang8},${rang9})`;
})

a.addEventListener("mouseleave",function(){
     x.style.backgroundColor="white";
    y.style.backgroundColor="white";
    z.style.backgroundColor="white";

})