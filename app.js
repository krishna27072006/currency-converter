const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdown) {
  for (let currcode in countryList) {
    let newoption = document.createElement("option");
    newoption.innerText = currcode;
    newoption.value = currcode;
    select.append(newoption);

    if (select.name === "from" && currcode === "USD") {
      newoption.selected = true;
    }
    if (select.name === "to" && currcode === "INR") {
      newoption.selected = true;
    }
  }

  select.addEventListener("change", (e) => {
    updateFlag(e.target);
  });
}

// Update flag image
const updateFlag = (element) => {
  let currcode = element.value;
  let countrycode = countryList[currcode];
  let img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countrycode}/flat/64.png`;
};

// Button click → fetch & convert
btn.addEventListener("click", async (e) => {
  e.preventDefault();

  let amountInput = document.querySelector(".amount input");
  let amount = Number(amountInput.value);

  // Input validation
  if (isNaN(amount) || amount <= 0) {
    amount = 1;
    amountInput.value = "1";
  }

  try {
    const URL = `${BASE_URL}/${fromcurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();

    let rate =
      data[fromcurr.value.toLowerCase()][
        tocurr.value.toLowerCase()
      ];

    // Same currency or missing key safety
    if (!rate) rate = 1;

    let finalAmount = amount * rate;

    msg.innerText = `${amount} ${fromcurr.value} = ${finalAmount.toFixed(
      2
    )} ${tocurr.value}`;
  } catch (err) {
    msg.innerText = "Error fetching exchange rate";
    console.error(err);
  }
});

