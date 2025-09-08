const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
let input = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    let value = btn.textContent;

    if (value === "AC") {
      input = "";
      display.textContent = "0";
    } 
    else if (value === "=") {
      try {
        input = eval(input).toString();
        display.textContent = input;
      } catch {
        display.textContent = "Error";
        input = "";
      }
    } 
    else if (value === "x²") {
      try {
        input = (Math.pow(eval(input), 2)).toString();
        display.textContent = input;
      } catch {
        display.textContent = "Error";
        input = "";
      }
    } 
    else {
      input += value;
      display.textContent = input;
    }
  });
});
