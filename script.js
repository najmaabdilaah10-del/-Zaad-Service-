
let balance = 1000;

function checkBalance() {
    alert("Your balance is $" + balance.toFixed(2));
}

function sendMoney() {
    let amount = prompt("Enter amount to send:");

    if (amount === null) return;

    amount = Number(amount);

    if (amount > 0 && amount <= balance) {
        balance -= amount;

        document.getElementById("balance").innerText =
            "$" + balance.toFixed(2);

        alert("Demo transfer successful!");
    } else {
        alert("Invalid amount!");
    }
}

function history() {
    alert("Transaction History: Demo only");
}
