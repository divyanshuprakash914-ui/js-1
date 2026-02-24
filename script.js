const button = document.querySelector("#button");

button.addEventListener("click", ()=> {
    const bill_amount = document.querySelector("#bill-amount");
    const tip_percentage = document.querySelector("#tip-percentage");
    let final_value = Number(bill_amount.value) + Number(tip_percentage.value) / 100 * Number(bill_amount.value);
    const tip_amount = document.querySelector("#tip-amount");

    tip_amount.textContent = final_value;
});