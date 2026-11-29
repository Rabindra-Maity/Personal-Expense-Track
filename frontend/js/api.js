

const API_BASE_URL =
    window.location.hostname === "localhost" &&
    window.location.port === "5500"
        ? "http://localhost:3000/api"
        : "/api";


// Common API request function
async function apiRequest(endpoint, options = {}) {
    try {

        console.log("Request URL:", `${API_BASE_URL}${endpoint}`);
console.log("Request options:", options);

        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            },
            credentials: "include"
        });

        const responseText = await response.text();

        let data;

        try {
            data = responseText ? JSON.parse(responseText) : {};
        } catch {
            throw new Error(
                `Server returned HTML or invalid JSON. Status: ${response.status}. Response: ${responseText.slice(0, 200)}`
            );
        }

        if (!response.ok) {
            throw new Error(data.message || "Something went wrong");
        }

        return data;

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}


// ==============================
// AUTHENTICATION APIs
// ==============================

// Register user
async function registerUser(userData) {
    return await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData)
    });
}


// Login user
async function loginUser(userData) {
    return await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(userData)
    });
}


// Logout user
async function logoutUser() {
    return await apiRequest("/auth/logout", {
        method: "POST"
    });
}


// ==============================
// TRANSACTION APIs
// ==============================

// Get all transactions
async function getTransactions() {
    return await apiRequest("/transactions/getAll", {
        method: "GET"
    });
}


// Get single transaction
async function getTransactionById(id) {
    return await apiRequest(`/transactions/${id}`, {
        method: "GET"
    });
}


// Create transaction
async function createTransaction(transactionData) {
    console.log("Sending transaction data:", transactionData);

    return await apiRequest("/transactions", {
        method: "POST",
        body: JSON.stringify(transactionData)
    });
}


// Update transaction
async function updateTransaction(id, transactionData) {
    return await apiRequest(`/transactions/${id}`, {
        method: "PUT",
        body: JSON.stringify(transactionData)
    });
}


// Delete transaction
async function deleteTransaction(id) {
    return await apiRequest(`/transactions/${id}`, {
        method: "DELETE"
    });
}
