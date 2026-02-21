// Menu Active Link
const menuLinks = document.querySelectorAll(".menu_link");
const currentPage = window.location.pathname.split('/').pop();


menuLinks.forEach(link => {
    if(link.getAttribute('href') === currentPage){
        link.style.color = 'orange';
    } else {
        link.style.color = 'white';
    }
});

// Currency Table
const currencies = [
    {name: "USD", value: 406.50},
    {name: "EUR", value: 445.20},
    {name: "RUB", value: 5.30},
    {name: "GBP", value: 510.10}
];

const currencyBody = document.getElementById("currencyBody");
if(currencyBody){
    currencies.forEach(currency => {
        const row = document.createElement('tr');
        row.innerHTML = `<td>${currency.name}</td><td>${currency.value.toFixed(2)}</td>`;
        currencyBody.appendChild(row);
    });
}

// Loan Calculator
const calcLoanBtn = document.getElementById("calcLoanBtn");
if(calcLoanBtn){
    calcLoanBtn.addEventListener("click", () => {
        const amount = Number(document.getElementById("loanAmount").value);
        const months = Number(document.getElementById("loanMonths").value);
        const rate = Number(document.getElementById("loanRate").value) / 100 / 12;
        const monthlyPayment = (amount * rate) / (1 - Math.pow(1 + rate, -months));
        document.getElementById("loanResult").textContent = 
            `Ամսական վճար՝ ${monthlyPayment.toFixed(0)} AMD`;
    });
}

// Deposit Calculator
const calcDepositBtn = document.getElementById("calcDepositBtn");
if(calcDepositBtn){
    calcDepositBtn.addEventListener("click", () => {
        const amount = Number(document.getElementById("depositAmount").value);
        const months = Number(document.getElementById("depositMonths").value);
        const rate = Number(document.getElementById("depositRate").value) / 100 / 12;
        const total = amount * Math.pow(1 + rate, months);
        document.getElementById("depositResult").textContent = 
            `Ընդհանուր եկամուտը՝ ${total.toFixed(0)} AMD`;
    });
}

// Burger Menu
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
const closeMenu = document.getElementById("closeMenu");

if(burger && menu){
    burger.addEventListener("click", () => menu.classList.add("active"));
}

if(closeMenu && menu){
    closeMenu.addEventListener("click", () => menu.classList.remove("active"));
}

// Բացի X կոճակից, երբ մենյուի վրա ինչ-որ link սեղմեն, մենյուն նույնպես փակվի
menuLinks.forEach(link => {
    link.addEventListener("click", () => {
        if(menu.classList.contains("active")){
            menu.classList.remove("active");
        }
    });
});




