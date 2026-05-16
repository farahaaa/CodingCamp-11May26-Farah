const itemName = document.getElementById("itemName");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transactionList");
const balance = document.getElementById("balance");

const themeToggle =
  document.getElementById("themeToggle");

const warningMessage =
  document.getElementById("warningMessage");

const sortOption =
  document.getElementById("sortOption");

const ctx =
  document.getElementById("expenseChart");

let expenseChart;

let totalBalance = 0;

let transactions = [];

addBtn.addEventListener(
  "click",
  addTransaction
);

themeToggle.addEventListener(
  "click",
  function () {

    document.body.classList.toggle(
      "dark-mode"
    );

  }
);

sortOption.addEventListener(
  "change",
  sortTransactions
);

function addTransaction() {

  const nameValue = itemName.value;

  const amountValue = amount.value;

  const categoryValue = category.value;

  if (
    nameValue === "" ||
    amountValue === "" ||
    categoryValue === ""
  ) {

    alert("Please fill all fields");

    return;
  }

  const transaction = {

    name: nameValue,

    amount: Number(amountValue),

    category: categoryValue

  };

  transactions.push(transaction);

  localStorage.setItem(
    "transactions",
    JSON.stringify(transactions)
  );

  renderTransactions();

  itemName.value = "";

  amount.value = "";

  category.value = "";
}

function renderTransactions() {

  transactionList.innerHTML = "";

  totalBalance = 0;

  transactions.forEach(function (transaction) {

    const li =
      document.createElement("li");

    li.innerHTML = `
      <strong>${transaction.name}</strong><br>

      Rp ${transaction.amount}<br>

      ${transaction.category}<br><br>

      <button class="delete-btn">
        Delete
      </button>
    `;

    transactionList.appendChild(li);

    totalBalance += transaction.amount;

    const deleteBtn =
      li.querySelector(".delete-btn");

    deleteBtn.addEventListener(
      "click",
      function () {

        transactions =
          transactions.filter(
            item => item !== transaction
          );

        localStorage.setItem(
          "transactions",
          JSON.stringify(transactions)
        );

        renderTransactions();

      }
    );

  });

  balance.textContent =
    `Rp ${totalBalance}`;

  updateChart();

  checkLimit();
}

function updateChart() {

  const foodTotal =
    transactions
      .filter(
        item => item.category === "Food"
      )
      .reduce(
        (total, item) =>
          total + item.amount,
        0
      );

  const transportTotal =
    transactions
      .filter(
        item =>
          item.category === "Transport"
      )
      .reduce(
        (total, item) =>
          total + item.amount,
        0
      );

  const funTotal =
    transactions
      .filter(
        item => item.category === "Fun"
      )
      .reduce(
        (total, item) =>
          total + item.amount,
        0
      );

  if (expenseChart) {

    expenseChart.destroy();

  }

  expenseChart = new Chart(ctx, {

    type: "pie",

    data: {

      labels: [
        "Food",
        "Transport",
        "Fun"
      ],

      datasets: [{

        data: [
          foodTotal,
          transportTotal,
          funTotal
        ],

        backgroundColor: [
          "green",
          "blue",
          "orange"
        ]

      }]

    }

  });

}

function checkLimit() {

  if (totalBalance > 100000) {

    warningMessage.textContent =
      "Warning! Spending limit exceeded!";

  } else {

    warningMessage.textContent = "";

  }

}

function sortTransactions() {

  const sortValue =
    sortOption.value;

  if (sortValue === "amount") {

    transactions.sort(
      (a, b) =>
        a.amount - b.amount
    );

  }

  if (sortValue === "category") {

    transactions.sort(
      (a, b) =>
        a.category.localeCompare(
          b.category
        )
    );

  }

  renderTransactions();
}

window.addEventListener(
  "load",
  function () {

    const savedTransactions =
      localStorage.getItem(
        "transactions"
      );

    if (savedTransactions) {

      transactions =
        JSON.parse(savedTransactions);

      renderTransactions();

    }

  }
);