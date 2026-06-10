// Функция-помощник для имитации вывода console.log прямо на страницу
function printToPage(text, isHeader = false) {
  const container = document.getElementById("log-container");
  if (!container) return;
  
  const el = document.createElement("div");
  if (isHeader) {
    el.className = "section-title";
    el.innerText = `[ Раздел: ${text} ]`;
  } else {
    el.className = "log-line";
    el.innerText = text;
  }
  container.appendChild(el);
}

// === if ===
printToPage("if / else", true);
let age = 17;
if (age >= 18) {
  printToPage("Совершеннолетний");
} else {
  printToPage("Несовершеннолетний");
}

// === switch ===
printToPage("switch", true);
let day = 3;
switch (day) {
  case 1: printToPage("Понедельник"); break;
  case 2: printToPage("Вторник"); break;
  case 3: printToPage("Среда"); break;
}

// === for ===
printToPage("Цикл for", true);
for (let i = 1; i <= 5; i++) {
  printToPage(i);
}

// === while ===
printToPage("Цикл while", true);
let n = 3;
while (n > 0) {
  printToPage(n);
  n--;
}

// === do while ===
printToPage("Цикл do while", true);
let x = 0;
do {
  printToPage("Выполнится хотя бы раз");
  x++;
} while (x < 1);

// === break ===
printToPage("Оператор break", true);
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;
  printToPage(i);
}

// === continue ===
printToPage("Оператор continue", true);
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  printToPage(i);
}

// === return ===
printToPage("Оператор return (вызов функции)", true);
function multiply(a, b) {
  return a * b;
}
printToPage("Результат multiply(4, 5): " + multiply(4, 5));