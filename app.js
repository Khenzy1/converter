const math = document.getElementById('maths');
const inputs = document.getElementById('input');
const inputse = document.getElementById('inputa');
const resultBtn = document.getElementById('equal');
console.log(math,inputs,inputse,resultBtn);


function calx(e) {
    console.log(e);
    const user = math.value;
    if (user === '*') {
        let x = Number(inputs.value) * 1000;
        inputse.value = x;
    } else if (user === '/') {
        let x = Number(inputs.value) / 1000;
        inputs.value = x;
    } else if (user === '#') {
        let x = Number(inputs.value) / 10;
        inputse.value = x;
    } else if (user === '-') {
        let x = Number(inputs.value) / 2.54;
        inputse.value = x;
    } else if (user === ';') {
        let x = Number(inputs.value) / 2.2;
        inputse.value = x;
    } else if (user === ':') {
        let x = Number(inputs.value) / 1.8 + 32;
        inputse.value = x;
    } else if (user === ',') {
        let x = Number(inputs.value) * 60;
        inputse.value = x;
    } else if (user === '$') {
        let x = Number(inputs.value) * 60;
        inputse.value = x;
    } else if (user === '!') {
        let x = Number(inputs.value) / 1400;
        inputse.value = math.round(x);
     }

}

resultBtn.addEventListener('click', calx);