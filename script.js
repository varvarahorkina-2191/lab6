"use strict";

// Возведение в степень.
document.getElementById("power-form").onsubmit = function (event) {
    // Отменяем перезагрузку страницы при отправке формы.
    event.preventDefault();
    let output = document.getElementById("power-result");
    output.className = "";

    try {
        let x = document.getElementById("power-x").value;
        let n = document.getElementById("power-n").value;
        let result = pow(Number(x), n);
        output.textContent = "Результат — " + result;
    } catch (error) {
        // Если число введено неверно, показываем сообщение.
        output.textContent = error.message;
        output.className = "error";
    }
};

// Наибольший общий делитель.
document.getElementById("gcd-form").onsubmit = function (event) {
    // Отменяем перезагрузку страницы при отправке формы.
    event.preventDefault();
    let output = document.getElementById("gcd-result");
    output.className = "";

    try {
        let a = document.getElementById("gcd-a").value;
        let b = document.getElementById("gcd-b").value;
        let result = gcd(a, b);
        output.textContent = "Результат — " + result;
    } catch (error) {
        // Если число введено неверно, показываем сообщение.
        output.textContent = error.message;
        output.className = "error";
    }
};

// Наименьшая цифра.
document.getElementById("digit-form").onsubmit = function (event) {
    // Отменяем перезагрузку страницы при отправке формы.
    event.preventDefault();
    let output = document.getElementById("digit-result");
    output.className = "";

    try {
        let x = document.getElementById("digit-x").value;
        let result = minDigit(x);
        output.textContent = "Результат — " + result;
    } catch (error) {
        // Если число введено неверно, показываем сообщение.
        output.textContent = error.message;
        output.className = "error";
    }
};

// Склонение слова «запись».
document.getElementById("plural-form").onsubmit = function (event) {
    // Отменяем перезагрузку страницы при отправке формы.
    event.preventDefault();
    let output = document.getElementById("plural-result");
    output.className = "";

    try {
        let n = document.getElementById("plural-n").value;
        let result = pluralizeRecords(n);
        output.textContent = result;
    } catch (error) {
        // Если число введено неверно, показываем сообщение.
        output.textContent = error.message;
        output.className = "error";
    }
};

// Числа Фибоначчи.
document.getElementById("fibonacci-form").onsubmit = function (event) {
    // Отменяем перезагрузку страницы при отправке формы.
    event.preventDefault();
    let output = document.getElementById("fibonacci-result");
    output.className = "";

    try {
        let n = document.getElementById("fibonacci-n").value;
        let result = fibb(n);
        output.textContent = "Результат — " + result;
    } catch (error) {
        // Если число введено неверно, показываем сообщение.
        output.textContent = error.message;
        output.className = "error";
    }
};

// При изменении числа убираем старый ответ или сообщение об ошибке.
let forms = document.querySelectorAll("form");
for (let i = 0; i < forms.length; i++) {
    forms[i].oninput = function () {
        let output = this.querySelector("output");
        output.textContent = "";
        output.className = "";
    };
}
