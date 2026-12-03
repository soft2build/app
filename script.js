function add(num1,num2,num3)
{ return num1+num2+num3 }

function calculateSum() {
    // Get the values from the input boxes
    // .value gets the text, Number() turns it into a math number
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let c = Number(document.getElementById("num3").value);

    // Call your add function
    let total = add(a, b, c);

    // Show the answer on the page
    document.getElementById("result").innerText = "Sum = " + total;
}