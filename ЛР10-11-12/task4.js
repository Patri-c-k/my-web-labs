// task4.js — внешний файл скрипта для Задания 4
// Уравнение со скриншота: y + 1/(x^2 - 4) = 0  =>  y = 1 / (4 - x^2)

function solveEquation(x) {
  // Исключительная ситуация: знаменатель (4 - x^2) не должен быть равен нулю
  if (x === 2 || x === -2) {
    throw new Error('Ошибка: деление на ноль (x = ±2 недопустимо)');
  }
  
  // Правильный расчет по новому уравнению
  var y = 1 / (4 - Math.pow(x, 2));
  return y;
}

// Найти корни уравнения при y = 0: 1 / (4 - x^2) = 0
// Дробь равна нулю, только когда её числитель равен нулю. Но в числителе у нас всегда 1.
// Значит, у этого уравнения нет действительных корней!
function findRoots() {
  throw new Error('Уравнение при y = 0 не имеет действительных корней (числитель равен 1)');
}

// Главная функция (остается такой же, адаптированной под инпут)
function runTask4() {
  var inputVal = document.getElementById('x-value').value.trim();
  var resultDiv = document.getElementById('result-box');

  resultDiv.className = 'result-display';
  resultDiv.innerHTML = '';

  inputVal = inputVal.replace(',', '.');
  var x = parseFloat(inputVal);

  if (isNaN(x) || inputVal === '') {
    alert('Ошибка: Пожалуйста, введите корректное число!');
    return;
  }

  try {
    var y = solveEquation(x);
    
    resultDiv.className = 'result-display show';
    resultDiv.innerHTML = '✓ Результат расчета:<br>' +
                          'Для x = ' + x + '<br>' +
                          'y = ' + y.toFixed(6);

  } catch (e) {
    // Сюда попадет ошибка деления на ноль, если ввести 2 или -2
    alert(e.message);
  }
}