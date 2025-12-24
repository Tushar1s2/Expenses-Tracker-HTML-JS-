let inp = document.querySelector("#inp1");
let amt = document.querySelector("#inp2");
let btn = document.querySelector(".submit");
let ul = document.querySelector("ul");
let b = document.querySelector("#balance");
let i = document.querySelector("#income");

let balanceAmount = Math.floor(Math.random() * 10000) + 1;
let income = Math.floor(Math.random() * 25000) + 1;

i.innerText = income;
b.innerText = balanceAmount;


btn.addEventListener("click", function () {

    let item = document.createElement("li");
    item.innerText = inp.value;

    if (inp.value.trim() === "" || amt.value.trim() === "") return;
    let expenseAmount=Number(amt.value);
    balanceAmount -= expenseAmount;
    b.innerText=balanceAmount;


    let delbtn = document.createElement("button");
    delbtn.innerText = "Delete";
    delbtn.classList.add("delete");

    let span = document.createElement("span");
    span.innerText = ` ₹${expenseAmount}`;

    item.append(span);
    span.appendChild(delbtn);
    ul.appendChild(item);

    document.querySelectorAll(".delete").forEach(function () {
        delbtn.addEventListener("click", function () {
            item.remove();
        })

    });

    inp.value = "";
    amt.value = "";
})

amt.addEventListener("keypress", function (e) {
    if (e.key == "Enter") {
        btn.click();
    }
});