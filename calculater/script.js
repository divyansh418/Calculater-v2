function add(){
    let a = parseFloat(document.getElementById("number1").value);
    let b = parseFloat(document.getElementById("number2").value);
    let sum=a+b;
    document.getElementById("add").innerHTML = "Sum="+sum;
}
function minus(){
    let a = parseFloat(document.getElementById("number1").value);
    let b = parseFloat(document.getElementById("number2").value);
    let minus=a-b;
    document.getElementById("minus").innerHTML = "Subtraction="+minus;
}
function mul(){
    let a = parseFloat(document.getElementById("number1").value);
    let b = parseFloat(document.getElementById("number2").value);
    let Multiply=a*b;
    document.getElementById("Multiply").innerHTML = "Multiply="+Multiply;
}
function div(){
    let a = parseFloat(document.getElementById("number1").value);
    let b = parseFloat(document.getElementById("number2").value);
    let Divide=Number((a/b).toFixed(3));
    document.getElementById("Divide").innerHTML = "Divide="+Divide;
}
function mode(){
    let a = parseFloat(document.getElementById("number1").value);
    let b = parseFloat(document.getElementById("number2").value);
    let Remainder=a%b;
    document.getElementById("Remainder").innerHTML = "Remainder="+Remainder;
}