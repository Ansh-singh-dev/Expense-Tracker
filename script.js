onclick = "filterExpenses('Food')"
document.addEventListener('DOMContentLoaded', () => {

let expenses = [];

const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const categorySelect = document.getElementById('category'); 
const addBtn = document.getElementById('add-btn');
const expenseList = document.getElementById('expense-list');
const totalAmount = document.getElementById('totalAmount');

let total = 0;

const savedExpenses = localStorage.getItem('expenses');

if (savedExpenses) {
    expenses = JSON.parse(savedExpenses);

    expenses.forEach(expense => {
        createExpenseItem(expense);
    });
}

function createExpenseItem(expense) {

    const expenseItem = document.createElement('div');
    expenseItem.classList.add('expense-item');

    const expenseText = document.createElement('span');

    let emoji = "";

    if (expense.category === "Food") {
        emoji = "🍔";
    } else if (expense.category === "Bills") {
        emoji = "💡";
    } else if (expense.category === "Transport") {
        emoji = "🚗";
    } else if (expense.category === "Gym") {
        emoji = "🏋️";
    } else if (expense.category === "Shopping") {
        emoji = "🛍️";
    } else {
        emoji = "💸";
    }

    expenseText.textContent = `${emoji} ${expense.description} - $${expense.amount}`;

    const deleteButton = document.createElement('button');
    deleteButton.classList.add('deleteButton');
    deleteButton.textContent = '✕';

    deleteButton.addEventListener('click', () => {

        expenseList.removeChild(expenseItem);

        expenses = expenses.filter(e => e !== expense);

        localStorage.setItem('expenses', JSON.stringify(expenses));

        total -= expense.amount;
        totalAmount.textContent = total.toFixed(2);
    });

    expenseItem.appendChild(expenseText);
    expenseItem.appendChild(deleteButton);

    expenseList.appendChild(expenseItem);

    total += expense.amount;
    totalAmount.textContent = total.toFixed(2);
}

addBtn.addEventListener('click', () => {

    const description = descriptionInput.value;
    const amount = Number(amountInput.value);
    const category = categorySelect.value; 

    if (description === '' || amount === 0) {
        return;
    }

    const expense = {
        description: description,
        amount: amount,
        category: category 
    };

    expenses.push(expense);

    localStorage.setItem('expenses', JSON.stringify(expenses));

    createExpenseItem(expense);

    descriptionInput.value = '';
    amountInput.value = '';
});

descriptionInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

amountInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

});