
document.addEventListener("DOMContentLoaded", () => {
    loadDashboard();

    const transactionForm = document.getElementById("transactionForm");
    const logoutBtn = document.getElementById("logoutBtn");

    // Add transaction form submission
    if (transactionForm) {
        transactionForm.addEventListener("submit", handleAddTransaction);
    }

    // Logout button
    if (logoutBtn) {
        logoutBtn.addEventListener("click", handleLogout);
    }
});


// =====================================
// LOAD DASHBOARD
// =====================================

async function loadDashboard() {
    try {
        const result = await getTransactions();

        // Supports either { transactions: [] } or { data: { transactions: [] } }
        const transactions =
            result.transactions ||
            result.data?.transactions ||
            [];

        displayTransactions(transactions);
        calculateSummary(transactions);

    } catch (error) {
        console.error("Dashboard loading error:", error.message);

        showMessage(
            "transactionMessage",
            error.message || "Unable to load transactions."
        );
    }
}


// =====================================
// DISPLAY TRANSACTIONS
// =====================================

function displayTransactions(transactions) {
    const transactionList = document.getElementById("transactionList");

    if (!transactionList) return;

    transactionList.innerHTML = "";

    if (!transactions.length) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "No transactions found.";

        row.appendChild(cell);
        transactionList.appendChild(row);

        return;
    }

    transactions.forEach((transaction) => {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = transaction.title || "";

        const categoryCell = document.createElement("td");
        categoryCell.textContent = transaction.category || "";

        const dateCell = document.createElement("td");
        dateCell.textContent = transaction.date
            ? new Date(transaction.date).toLocaleDateString()
            : "-";

        const typeCell = document.createElement("td");
        typeCell.textContent = transaction.type || "";
        typeCell.className =
            transaction.type === "income"
                ? "income-text"
                : "expense-text";

        const amountCell = document.createElement("td");
        amountCell.textContent = formatCurrency(transaction.amount);

        const actionCell = document.createElement("td");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "action-btn";

        deleteBtn.addEventListener("click", () => {
            handleDeleteTransaction(transaction._id);
        });

        actionCell.appendChild(deleteBtn);

        row.append(
            titleCell,
            categoryCell,
            dateCell,
            typeCell,
            amountCell,
            actionCell
        );

        transactionList.appendChild(row);
    });
}


// =====================================
// CALCULATE SUMMARY
// =====================================

function calculateSummary(transactions) {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((transaction) => {
        const amount = Number(transaction.amount) || 0;

        if (transaction.type === "income") {
            totalIncome += amount;
        } else if (transaction.type === "expense") {
            totalExpense += amount;
        }
    });

    const balance = totalIncome - totalExpense;

    document.getElementById("totalBalance").textContent =
        formatCurrency(balance);

    document.getElementById("totalIncome").textContent =
        formatCurrency(totalIncome);

    document.getElementById("totalExpense").textContent =
        formatCurrency(totalExpense);
}


// =====================================
// ADD TRANSACTION
// =====================================

async function handleAddTransaction(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = document.getElementById("amount").value;
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const note = document.getElementById("note").value.trim();

    const numericAmount = Number(amount);

    if (
        !title ||
        !amount ||
        !type ||
        !category ||
        !Number.isFinite(numericAmount) ||
        numericAmount <= 0
    ) {
        showMessage(
            "transactionMessage",
            "Please enter valid transaction details."
        );
        return;
    }

    const transactionData = {
        title,
        amount: numericAmount,
        type,
        category,
        date: date || new Date().toISOString(),
        note
    };

    try {
        const result = await createTransaction(transactionData);

        showMessage(
            "transactionMessage",
            result.message || "Transaction added successfully.",
            true
        );

        document.getElementById("transactionForm").reset();

        await loadDashboard();

    } catch (error) {
        showMessage(
            "transactionMessage",
            error.message || "Failed to add transaction."
        );
    }
}


// =====================================
// DELETE TRANSACTION
// =====================================

async function handleDeleteTransaction(id) {
    if (!id) return;

    const confirmed = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) return;

    try {
        const result = await deleteTransaction(id);

        showMessage(
            "transactionMessage",
            result.message || "Transaction deleted successfully.",
            true
        );

        await loadDashboard();

    } catch (error) {
        showMessage(
            "transactionMessage",
            error.message || "Failed to delete transaction."
        );
    }
}


// =====================================
// LOGOUT
// =====================================

async function handleLogout() {
    try {
        await logoutUser();

        window.location.href = "./login.html";

    } catch (error) {
        showMessage(
            "transactionMessage",
            error.message || "Logout failed."
        );
    }
}


// =====================================
// HELPER FUNCTIONS
// =====================================

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(Number(amount) || 0);
}


function showMessage(elementId, message, success = false) {
    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = message;

    element.style.color = success ? "#16a34a" : "#dc2626";
}
