const validPin = 1234;
const transactionData = [];

// function to get input value

function getInputValueNumber(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  const inputFieldValueNumber = parseInt(inputFieldValue);

  return inputFieldValueNumber;
}

function getInputValue(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  return inputFieldValue;
}

// function to get inner value

function getInnerText(id) {
  const element = document.getElementById(id);
  const elementValue = element.innerText;
  const elementValueNumber = parseInt(elementValue);

  return elementValueNumber;
}

// function to set innertext

function setInnerText(value) {
  const availableBalanceElement = document.getElementById("available-balance");
  availableBalanceElement.innerText = value;
}

// function to toggle

function handleToggle(id) {
  const forms = document.getElementsByClassName("form");
  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}

// function to toggle buttons
function handleToggleButton(id) {
  const formBtns = document.getElementsByClassName("form-btn");

  for (const formBtn of formBtns) {
    formBtn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    formBtn.classList.add("border-gray-300");
  }
  document.getElementById(id).classList.remove("border-gray-300");
  document
    .getElementById(id)
    .classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

// add money feature

document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    console.log("add money clicked");

    const bank = getInputValue("bank");
    const accountNumber = document.getElementById("add-account-number").value;

    const addAmount = getInputValueNumber("add-amount");

    if(addAmount<=0){
      alert("Invalid Amount")
      return
    }

    const pin = getInputValueNumber("add-pin");

    const availableBalance = getInnerText("available-balance");

    console.log(availableBalance);

    if (accountNumber.length < 11) {
      alert("Please Provide Valid Account Number");
      return;
    }

    if (pin !== validPin) {
      alert("Please Provide Valid Pin Number");
      return;
    }
    const totalNewAvailableBalance = addAmount + availableBalance;

    setInnerText(totalNewAvailableBalance);

    const data = {
      name: "Add Money",
      date: new Date().toLocaleTimeString(),
    };

    transactionData.push(data);
    console.log(transactionData);

    document
      .getElementById("transaction-button")
      .addEventListener("click", function () {
        const transactionContainer = document.getElementById(
          "transaction-container");
          transactionContainer.innerHTML = ""
        

        transactionContainer.innerText = "";

        for (const data of transactionData) {
          const div = document.createElement("div");
          div.innerHTML = `
        <div class="bg-white rounded-xl p-3 flex justify-between items-center mt-3">
            <div class="flex items-center">
              <div class="border-2 p-3 rounded-full border-white bg-gray-200">
                <img src="./assets/wallet1.png" class="mx-auto" alt="" />
              </div>
              <div class="ml-3">
                <h1>${data.name}</h1>
                <p>${data.date}</p>
              </div>
            </div>
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </div>
            `

          transactionContainer.appendChild(div);
        }
      });
  });

// cash out feature

document.getElementById("cashout-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const agentNumber = document.getElementById("add-agent-number").value;

  const amount = getInputValueNumber("withdraw-amount");

  const availableBalance = getInnerText("available-balance");

  if(amount<= 0 || amount>availableBalance){
    alert("Invalid Amount")
    return;
  }

  console.log(amount, availableBalance);

  if (agentNumber.length < 11) {
    alert("Invalid");
    return;
  }

  const totalNewAvailableBalance = availableBalance - amount;

  setInnerText(totalNewAvailableBalance);

  const data = {
      name: "Cash Out",
      date: new Date().toLocaleTimeString(),
    };

    transactionData.push(data);
});

// toggling feature

document.getElementById("add-button").addEventListener("click", function () {
  handleToggle("add-money-parent");

  handleToggleButton("add-button");
});
document
  .getElementById("cash-out-button")
  .addEventListener("click", function () {
    handleToggle("cash-out-parent");

    handleToggleButton("cash-out-button");
  });
document
  .getElementById("transfer-button")
  .addEventListener("click", function () {
    handleToggle("transfer-money-parent");

    handleToggleButton("transfer-button");
  });
document.getElementById("get-b-button").addEventListener("click", function () {
  handleToggle("get-bonus-parent");

  handleToggleButton("get-b-button");
});
document
  .getElementById("pay-bill-button")
  .addEventListener("click", function () {
    handleToggle("pay-bill-parent");

    handleToggleButton("pay-bill-button");
  });
document
  .getElementById("transaction-button")
  .addEventListener("click", function () {
    handleToggle("transaction-h-parent");

    handleToggleButton("transaction-button");
  });
