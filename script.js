const output = document.getElementById('output');
const cursor = document.getElementById('cursor');

// === ФАЗА 1: ІМІТАЦІЯ ТЕРМІНАЛУ З АНІМАЦІЄЮ ===

const terminalLines = [
    { type: 'log', text: "[SYSTEM_INIT] Accessing Birthday Kernel V2.025..." },
    { type: 'log', text: "[STATUS] Checking required modules: [OK]" },
    { type: 'progress', initial: "[PROCESS] Initiating festive decompression protocol...", final: 100, label: "Processing 987654321 bytes of pure happiness..." },
    { type: 'log', text: "[SUCCESS] Decompression complete." },
    { type: 'log', text: "[LAUNCH] Preparing animated greeting sequence..." },
    { type: 'log', text: "\n____________________________________________" },
    { type: 'log', text: "Initializing ASCII Display Module..." },
    { type: 'log', text: "____________________________________________\n" },
];

const BAR_LENGTH = 50; 
const FILL_CHAR = '#'; 
const EMPTY_CHAR = '-';
const PROGRESS_STEP = 1;  // Крок 1%
const PAUSE_TIME = 50;    // Пауза 50мс

let currentLog = "";
let isAnimated = false; // Флаг для запобігання повторному запуску анімації

// Функція для створення прогрес-бару
function buildProgressBar(percent) {
    const filledCount = Math.round(BAR_LENGTH * percent / 100);
    const emptyCount = BAR_LENGTH - filledCount;
    const bar = `[${FILL_CHAR.repeat(filledCount)}${EMPTY_CHAR.repeat(emptyCount)}]`;
    return bar;
}

// Функція для анімації прогрес-бару
function animateProgressBar(initialLine, finalPercent, label) {
    return new Promise(resolve => {
        let percent = 0;
        
        // Додаємо початковий рядок та прогрес-бар
        output.innerHTML += initialLine + '<br>';
        const progressElement = document.createElement('pre');
        progressElement.id = 'progress-bar';
        output.appendChild(progressElement);

        const interval = setInterval(() => {
            if (percent > finalPercent) {
                clearInterval(interval);
                progressElement.remove(); // Прибираємо прогрес-бар
                resolve();
                return;
            }
            
            const bar = buildProgressBar(percent);
            
            // Оновлюємо вміст прогрес-бару
            progressElement.textContent = `${bar} ${percent}% ${label ? `(${label})` : ''}`;

            percent += PROGRESS_STEP;
        }, PAUSE_TIME);
    });
}


// Функція, що запускає всю послідовність терміналу
async function runTerminalSequence() {
    output.innerHTML = '';
    cursor.style.display = 'inline-block';

    for (const item of terminalLines) {
        if (item.type === 'log') {
            output.innerHTML += item.text + '<br>';
            await new Promise(resolve => setTimeout(resolve, 500)); // Пауза між рядками логу
        } else if (item.type === 'progress') {
            output.innerHTML += item.initial + '<br>';
            await animateProgressBar(
                `[PROGRESS]`, 
                item.final, 
                item.label
            );
            // Додаємо фінальний статус
            output.innerHTML += `[SUCCESS] **100%** complete.\n`;
            await new Promise(resolve => setTimeout(resolve, 800)); 
        }
    }
    // Фаза 1 завершена
    startAsciiAnimation();
}


// === ФАЗА 2: ASCII-АНІМАЦІЯ ЗІ ЗМІНОЮ КОЛЬОРУ ===

// ASCII-АРТ (Скорпіон) - ТЕПЕР ОДИН СТАТИЧНИЙ КАДР З ВЕЛИКИМ ТЕКСТОМ
const asciiFrames = [
`
                                
       ████████     ████████      
     ████████████████████████     
    ██████████████████████████    
    ███████████████████████████   
    ███████████████████████████   
    ███████████████████████████   
     ██████████████████████████   
      ████████████████████████    
       ██████████████████████     
         ████████████████         
           ████████████           
             ████████             
               ████               
                 ██               
                                
[ACCESS GRANTED] З ДНЕМ НАРОДЖЕННЯ!
`
];

// Кольори для циклічної зміни
const colors = ['#00FF00', '#FFD700', '#00FFFF', '#FF00FF', '#FF4500']; // Зелений, Золотий, Блакитний, Маджента, Помаранчевий

function startAsciiAnimation() {
    output.innerHTML = ''; // Очищаємо термінал
    cursor.style.display = 'none'; // Приховуємо курсор

    let colorIndex = 0;
    const asciiContainer = document.createElement('pre');
    asciiContainer.className = 'ascii-frame';
    output.appendChild(asciiContainer);
    asciiContainer.style.display = 'block';

    // Встановлюємо статичний ASCII-арт
    asciiContainer.textContent = asciiFrames[0];

    // Запускаємо цикл зміни кольорів
    setInterval(() => {
        // Змінюємо колір тексту терміналу
        document.body.style.color = colors[colorIndex];
        
        // Змінюємо колір самого ASCII-арту (застосовуючи той же колір або інший)
        asciiContainer.style.color = colors[colorIndex];

        colorIndex = (colorIndex + 1) % colors.length;
    }, 500); // Кожні 0.5 секунди колір буде змінюватись
}


// === ЗАПУСК ===
window.onload = runTerminalSequence;