function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomize() {
    const divs = document.querySelectorAll(".grid-container div");

    divs.forEach(function (div) {
        let scale = randomNumber(0.5, 1.2); 
        let translateX = randomNumber(-50, 50); 
        let translateY = randomNumber(-20, 20); 
        let rotate = randomNumber(0, 360); 

        div.style.transform = `scale(${scale}) translate(${translateX}%, ${translateY}%) rotate(${rotate}deg)`;
    });
    
    console.log(divs.length, "randomize!");
}

document.addEventListener("click", randomize);