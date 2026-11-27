"use strict";

// Проверяем целое неотрицательное число и переводим его в BigInt.
// BigInt нужен, чтобы большие целые числа не округлялись.
function nonNegativeInteger(value) {
    if (typeof value === "number" && !Number.isSafeInteger(value)) {
        throw new Error("Введите целое число. Большие числа передавайте строкой.");
    }

    let text = String(value).trim();
    // Разрешены только цифры от 0 до 9.
    if (!/^[0-9]+$/.test(text)) {
        throw new Error("Введите целое неотрицательное число.");
    }
    return BigInt(text);
}

// 1. Возведение в степень без Math.pow и оператора **.
function pow(x, n) {
    if (typeof x !== "number" || !Number.isFinite(x)) {
        throw new Error("Введите конечное число в основание степени.");
    }

    n = nonNegativeInteger(n);
    if (n === 0n) {
        throw new Error("Степень должна быть не меньше 1.");
    }

    let result = 1;
    // Уменьшаем степень вдвое, чтобы большие степени не тормозили страницу.
    while (n > 0n) {
        // Если степень нечётная, учитываем одно умножение на x.
        if (n % 2n === 1n) {
            result = result * x;
        }
        n = n / 2n;
        if (n > 0n) {
            x = x * x;
        }
    }

    if (!Number.isFinite(result)) {
        throw new Error("Результат слишком велик для числового типа Number.");
    }
    return result;
}

// 2. Алгоритм Евклида: заменяем числа делителем и остатком.
function gcd(a, b) {
    a = nonNegativeInteger(a);
    b = nonNegativeInteger(b);

    while (b !== 0n) {
        let remainder = a % b;
        a = b;
        b = remainder;
    }
    return a;
}

// 3. По очереди проверяем цифры числа справа налево.
function minDigit(x) {
    x = nonNegativeInteger(x);
    let minimum = 9n;

    // do...while выполняется хотя бы один раз, даже если x равен 0.
    do {
        let digit = x % 10n;
        if (digit < minimum) {
            minimum = digit;
        }
        x = x / 10n;
    } while (x > 0n);

    return Number(minimum);
}

// 4. Выбираем окончание по последним одной и двум цифрам.
function pluralizeRecords(n) {
    n = nonNegativeInteger(n);
    let lastDigit = n % 10n;
    let lastTwoDigits = n % 100n;

    if (lastDigit === 1n && lastTwoDigits !== 11n) {
        return "В результате выполнения запроса была найдена " + n + " запись.";
    } else if (lastDigit >= 2n && lastDigit <= 4n
        && (lastTwoDigits < 12n || lastTwoDigits > 14n)) {
        return "В результате выполнения запроса было найдено " + n + " записи.";
    } else {
        return "В результате выполнения запроса было найдено " + n + " записей.";
    }
}

// 5. Каждое следующее число Фибоначчи равно сумме двух предыдущих.
function fibb(n) {
    n = nonNegativeInteger(n);
    if (n > 1000n) {
        throw new Error("Номер числа Фибоначчи должен быть от 0 до 1000.");
    }
    n = Number(n);

    let previous = 0n;
    let current = 1n;
    for (let i = 0; i < n; i++) {
        let next = previous + current;
        previous = current;
        current = next;
    }
    return previous;
}
