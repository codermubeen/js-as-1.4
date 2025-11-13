// 1



var fullName = "John Doe"; age = 30; skillLevel = "Intermediate";








// 2


//legal variable names

let userName = "Mobeen";
let age1 = 12;
let _totalAmount = 500;
let $price = 99.99;
let first_name = "Ali";



// illegal variable names

// let 1user = "Error";        // ❌ starts with a number
// let user name = "Error";    // ❌ space not allowed
// let @price = 10;            // ❌ special character not allowed
// let for = 5;                // ❌ reserved keyword
// let user-name = "Error";    // ❌ hyphen (-) not allowed (interpreted as minus)










// 3



document.getElementById("heading").innerHTML = "Rules for naming JS variables";

    document.getElementById("rule1").innerHTML = 
      "Variable names can only contain <b>letters</b>, <b>numbers</b>, <b>$</b>, and <b>_</b>. " +
      "For example: <code>$my_1stVariable</code>";

    document.getElementById("rule2").innerHTML = 
      "Variables must begin with a <b>letter</b>, <b>$</b> or <b>_</b>. " +
      "For example: <code>$name</code>, <code>_name</code> or <code>name</code>";

    document.getElementById("rule3").innerHTML = 
      "Variable names are case <b>sensitive</b>.";

    document.getElementById("rule4").innerHTML = 
      "Variable names should not be JS <b>keywords</b>.";