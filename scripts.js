function getInputValue(){
    return document.getElementById('bin').value;
}

function calculateDecimal(binary){
    return parseInt(binary, 2);
}

function main(){
    const binary = getInputValue();
    const decimal = calculateDecimal(binary);
    document.getElementById('Result').innerText = 'Decimal: ' + decimal;
    
}
