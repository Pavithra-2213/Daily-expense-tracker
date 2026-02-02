let total = 0;

function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = parseFloat(document.getElementById("expenseAmount").value);
    const category = document.getElementById("expenseCategory").value;

    if (name === "" || isNaN(amount) || category === "") {
        alert("Please fill all fields correctly");
        return;
    }

    const li = document.createElement("li");

    const expenseInfo = document.createElement("div");
    expenseInfo.className = "expense-info";
    expenseInfo.innerHTML = `${name} (${category}) - ₹${amount}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function () {
        li.remove();
        total -= amount;
        updateTotal();
    };

    li.appendChild(expenseInfo);
    li.appendChild(deleteBtn);

    document.getElementById("expenseList").appendChild(li);

    total += amount;
    updateTotal();

    // Clear inputs
    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseCategory").value = "";
}

function updateTotal() {
    document.getElementById("totalAmount").innerText = total.toFixed(2);
}
