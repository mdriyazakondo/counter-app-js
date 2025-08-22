const counter = document.getElementById("counter");
const increase = document.getElementById("increase");
const rest = document.getElementById("rest");
const decrease = document.getElementById("decrease");

let count = 0;

decrease.disabled = true;

increase.addEventListener("click", () => {
  count++;
  counter.innerText = count;

  if (count > 0) {
    decrease.disabled = false;
    // if (decrease.disabled === true) {
    //   decrease.style.backgroundColor = "gray";
    //   decrease.style.color = "red";
    // }
  }
});

decrease.addEventListener("click", () => {
  count--;
  counter.innerText = count;

  if (count <= 0) {
    decrease.disabled = true;
    // if (decrease.disabled === true) {
    //   decrease.style.backgroundColor = "transparent";
    // }
  }
});

rest.addEventListener("click", () => {
  count = 0;
  counter.innerText = count;

  if (count <= 0) {
    decrease.disabled = true;
    // if (decrease.disabled === true) {
    //   decrease.style.backgroundColor = "transparent";
    // }
  }
});
