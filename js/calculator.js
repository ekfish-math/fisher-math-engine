let display;


window.onload = function(){

    display = document.getElementById("display");

};


function input(value){

    display.value += value;

}


function clearDisplay(){

    display.value = "";

}
function deleteLast(){

    display.value =
    display.value.slice(0,-1);

}


function calculate(){

    try{

        let expression = display.value;


        // 隱式乘法處理

        // 數字後接括號
        expression = expression.replace(/(\d)\(/g, "$1*(");


        // 括號後接數字
        expression = expression.replace(/\)(\d)/g, ")*$1");


        // 括號後接括號
        expression = expression.replace(/\)\(/g, ")*(");


        display.value = eval(expression);

    }


    catch{

        display.value = "Error";

    }

}
function showMode(mode){


    document.getElementById("basic").style.display="none";

    document.getElementById("scientific").style.display="none";

    document.getElementById("algebra").style.display="none";

    document.getElementById("calculus").style.display="none";


    document.getElementById(mode).style.display="grid";


}