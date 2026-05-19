const questions = [
    { q: "Что такое Prepared Statements?", options: ["План атаки", "Шаблон запроса для защиты", "Тип вируса"], correct: 1 },
    { q: "Как хакер совершает XSS?", options: ["Через комментарии/формы", "Звонком", "Через флешку"], correct: 0 },
    { q: "Зачем нужно 'экранирование'?", options: ["Скрыть экран", "Превратить код в текст", "Удалить файлы"], correct: 1 },
    { q: "Что такое Brute Force?", options: ["Физический взлом", "Автоподбор паролей", "Перегрев сервера"], correct: 1 },
    { q: "Что гарантирует HTTPS?", options: ["Бесплатный вход", "Шифрование данных", "Быструю загрузку"], correct: 1 },
    { q: "Для чего нужна 2FA?", options: ["Вход вдвоем", "Второй уровень защиты", "Платная подписка"], correct: 1 },
    { q: "Что такое Фишинг?", options: ["Спорт", "Поддельные сайты-ловушки", "Тип кабеля"], correct: 1 },
    { q: "Безопасно ли хранить пароли в Excel?", options: ["Да", "Нет, это риск", "Только если есть пароль на файл"], correct: 1 },
    { q: "Зачем обновлять программы?", options: ["Для дизайна", "Закрыть уязвимости", "Для памяти"], correct: 1 },
    { q: "Какая длина пароля лучше?", options: ["6 цифр", "От 12 символов", "Дата рождения"], correct: 1 },
    { q: "Что такое Социальная Инженерия?", options: ["Учеба", "Манипуляция людьми", "Профсоюз"], correct: 1 },
    { q: "Если хакер видит чужой профиль через ссылку, это...", options: ["Ошибка доступа", "Глюк интернета", "Магия"], correct: 0 },
    { q: "Где нужно проверять пароль?", options: ["В браузере", "На сервере", "В базе данных напрямую"], correct: 1 },
    { q: "Что означает замочек в адресной строке браузера (HTTPS)?", options: ["Сайт нельзя взломать", "Данные шифруются", "На сайте нет вирусов"], correct: 0 },
    { q: "Безопасно ли использовать один пароль для всех сайтов?", options: ["Да, так проще запомнить", "Нет, взлом одного аккаунта даст доступ ко всем", "Да, если пароль очень длинный и сложный"], correct: 1 },
    { q: "Какое соединение более безопасно для передачи данных?", options: ["Открытый Wi-Fi в кафе", "Мобильный интернет (4G/5G)", "Домашний Wi-Fi без пароля"], correct: 1 },
    { q: "Что такое 'цифровой след'?", options: ["Вирус, который портит файлы", "Информация, которую мы оставляем о себе в интернете", "История скачиваний в браузере"], correct: 1 },
    { q: "Какая из этих уязвимостей считается самой опасной в веб-приложениях?", options: ["Отсутствие иконки сайта", "Инъекции (Injection)", "Медленная загрузка картинок"], correct: 1 },
    { q: "В чем суть атаки CSRF (межсайтовая подделка запроса)?", options: ["Кража пароля пользователя", "Выполнение действий от имени авторизованного пользователя", "Удаление всех файлов на сервере"], correct: 1 },
    { q: "Что является 'топливом' для CSRF-атаки?", options: ["Слабый пароль пользователя", "Автоматическая передача Cookies браузером", "Отсутствие антивируса"], correct: 1 },
    { q: "Какая технология защищает данные при передаче в браузере?", options: ["SSL/TLS (HTTPS)", "Adobe Flash", "JavaScript"], correct: 0 },
    { q: "В чем основное преимущество HTTPS перед HTTP?", options: ["Сайт загружается в 2 раза быстрее", "Данные шифруются при передаче", "На сайте не будет рекламы"], correct: 1 },
    { q: "В чем заключается главная цель информационной безопасности веб-сайта?", options: ["Чтобы сайт красиво выглядел в браузере", "Обеспечение конфиденциальности, целостности и доступности данных", "Увеличение скорости загрузки картинок"], correct: 1 },
    { q: "Что из перечисленного является признаком фишинга?", options: ["Наличие политики конфиденциальности", "Таймер обратного отсчета, требующий немедленного ввода пароля", "Кнопка переключения языка"], correct: 1 },
    { q: "Какой URL-адрес, скорее всего, является фишинговым?", options: ["google.com", "acounts-gqogle.com.", "mail.ru"], correct: 1 },
];

let currentQuestionIndex = 0;
let score = 0;
let canAnswer = true;

function showPage(pageId) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    
    if (pageId === 'test-page') {
        function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; 
    }
    return array;
}
        if (typeof shuffle === "function") { 
            shuffle(questions); 
        }       
        currentQuestionIndex = 0;
        score = 0;
        document.getElementById('progress-wrapper').style.display = 'block';
        loadSingleQuestion();
    } else {
        document.getElementById('progress-wrapper').style.display = 'none';
    }
}

function loadSingleQuestion() {
    canAnswer = true;
    const q = questions[currentQuestionIndex];
    const container = document.getElementById('quiz-container');
    const feedback = document.getElementById('feedback');
    
    feedback.innerText = "";
    document.getElementById('next-btn').style.display = "none";
    document.getElementById('finish-btn').style.display = "none";
    document.getElementById('question-number').innerText = `ВОПРОС ${currentQuestionIndex + 1}/${questions.length}`;
    
    const percent = (currentQuestionIndex / questions.length) * 100;
    document.getElementById('progress-bar').style.width = percent + '%';

    container.innerHTML = `
        <div class="question-item">
            <p style="margin-bottom:15px;"><b>[?] ${q.q}</b></p>
            ${q.options.map((opt, i) => `
                <div class="answer-option" onclick="checkAnswer(${i}, this)">${opt}</div>
            `).join('')}
        </div>
    `;
}

function checkAnswer(index, element) {
    if (!canAnswer) return;
    canAnswer = false;

    const correct = questions[currentQuestionIndex].correct;
    const feedback = document.getElementById('feedback');
    const options = document.querySelectorAll('.answer-option');

    if (index === correct) {
        score++;
        element.classList.add('correct-fade');
        feedback.innerText = "[СТАТУС: ДОСТУП РАЗРЕШЕН]";
        feedback.style.color = "#00ff00";
    } else {
        element.classList.add('wrong-fade');
        options[correct].classList.add('correct-fade');
        feedback.innerText = "[СТАТУС: ОШИБКА]";
        feedback.style.color = "#ff0000";
    }

    if (currentQuestionIndex < questions.length - 1) {
        document.getElementById('next-btn').style.display = "inline-block";
    } else {
        document.getElementById('finish-btn').style.display = "inline-block";
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    loadSingleQuestion();
}

function calculateResults() {
    let rank = "";
    if (score <= 5) rank = "НОВИЧОК (NOOB)";
    else if (score <= 9) rank = "АНАЛИТИК (JUNIOR)";
    else if (score <= 13) rank = "СПЕЦИАЛИСТ (S-RANK)";
    else if (score <= 19) rank = "ПРИЗРАК СЕТИ (CYBER GHOST)";
    else rank = "КИБЕР-ЛЕГЕНДА (CYBER LEGEND)";

    document.getElementById('rank-display').innerHTML = `<span class="rank-badge">${rank}</span>`;
    document.getElementById('score-display').innerHTML = `<p>Успешно: ${score} из ${questions.length}</p>`;
    showPage('result-page');
}
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

// Устанавливаем размер на весь экран
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()*&&^%";
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = [];

// Начальная позиция капель
for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

function drawMatrix() {
    // Полупрозрачный черный фон для эффекта шлейфа
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff00"; // Зеленый цвет символов
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Если капля достигла низа или рандомно — возвращаем наверх
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

// Запускаем цикл анимации
setInterval(drawMatrix, 33);