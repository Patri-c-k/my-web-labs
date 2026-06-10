document.getElementById("start-test").addEventListener("click", function() {
  // 1. Окно Alert
  alert("Привет!");
  document.getElementById("res-alert").innerText = "Окно alert: Вызвано успешно.";

  // 2. Окно Confirm
  let ok = confirm("Ты уверен?");
  document.getElementById("res-confirm").innerText = "Ответ пользователя в confirm: " + (ok ? "Да (ОК)" : "Нет (Отмена)");

  // 3. Окно Prompt
  let name = prompt("Как тебя зовут?");
  if (name !== null && name.trim() !== "") {
    document.getElementById("res-prompt").innerText = "Ввод в prompt: Привет, " + name + "!";
  } else if (name === null) {
    document.getElementById("res-prompt").innerText = "Ввод в prompt: Пользователь отменил ввод текста.";
  } else {
    document.getElementById("res-prompt").innerText = "Ввод в prompt: Была введена пустая строка.";
  }

  // Показываем скрытый блок с результатами на странице
  document.getElementById("results-box").style.display = "block";
});