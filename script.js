const display = document.getElementById('display');

function append(input){
    display.value += input;
} 

function clearDisplay(){
    display.value = "";
}

function calculate(){
    let displayValue2 = "";
    for(let i = 0; i < display.value.length; i++){
        if(display.value[i] == '×'){
            displayValue2 += '*';
        }
        else if(display.value[i] == '÷'){
            displayValue2 += '/';
        }
        else{
            displayValue2 += display.value[i];
        }
    }
    display.value = eval(displayValue2);
}