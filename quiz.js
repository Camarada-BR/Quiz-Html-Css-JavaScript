const nome = localStorage.getItem("nomeUsuario");

if (!nome) {
    window.location.href = "index.html";
}

const questions = [
    {
        question: "Qual método JavaScript é usado para exibir uma mensagem de alerta?",
        answers: [
            { id: 1, text: "alert()", correct: true },
            { id: 2, text: "message()", correct: false },
            { id: 3, text: "prompt()", correct: false },
            { id: 4, text: "console.log()", correct: false },
        ],
    },

    {
        question: "Qual tag HTML é usada para criar um link?",
        answers: [
            { id: 1, text: "&lt;link&gt;", correct: false },
            { id: 2, text: "&lt;a&gt;", correct: true },
            { id: 3, text: "&lt;href&gt;", correct: false },
            { id: 4, text: "&lt;url&gt;", correct: false },
        ],
    },

    {
        question: "Qual propriedade CSS altera a cor do texto?",
        answers: [
            { id: 1, text: "font-color", correct: false },
            { id: 2, text: "text-color", correct: false },
            { id: 3, text: "color", correct: true },
            { id: 4, text: "background-color", correct: false },
        ],
    },

    {
        question: "Qual atributo HTML especifica o endereço de destino de um link?",
        answers: [
            { id: 1, text: "src", correct: false },
            { id: 2, text: "href", correct: true },
            { id: 3, text: "link", correct: false },
            { id: 4, text: "target", correct: false },
        ],
    },

    {
        question: "Qual seletor CSS seleciona todos os elementos &lt;p&gt;?",
        answers: [
            { id: 1, text: "#p", correct: false },
            { id: 2, text: ".p", correct: false },
            { id: 3, text: "p", correct: true },
            { id: 4, text: "*p", correct: false },
        ],
    },
    {
        question: "Como se declara uma variável em JavaScript?",
        answers: [
            { id: 1, text: "let x = 10;", correct: true },
            { id: 2, text: "var: x = 10;", correct: false },
            { id: 3, text: "int x = 10;", correct: false },
            { id: 4, text: "x := 10;", correct: false },
        ],
    },

    {
        question: "Qual tag HTML é usada para inserir uma imagem?",
        answers: [
            { id: 1, text: "&lt;img&gt;", correct: true },
            { id: 2, text: "&lt;image&gt;", correct: false },
            { id: 3, text: "&lt;pic&gt;", correct: false },
            { id: 4, text: "&lt;src&gt;", correct: false },
        ],
    },

    {
        question: "Qual propriedade CSS define o tamanho da fonte?",
        answers: [
            { id: 1, text: "text-size", correct: false },
            { id: 2, text: "font-size", correct: true },
            { id: 3, text: "size", correct: false },
            { id: 4, text: "font-style", correct: false },
        ],
    },

    {
        question: "Qual função JavaScript converte uma string em número inteiro?",
        answers: [
            { id: 1, text: "parseInt()", correct: true },
            { id: 2, text: "toInteger()", correct: false },
            { id: 3, text: "Number()", correct: false },
            { id: 4, text: "parseFloat()", correct: false },
        ],
    },

    {
        question: "Qual elemento HTML é usado para criar uma lista ordenada?",
        answers: [
            { id: 1, text: "&lt;ul&gt", correct: false },
            { id: 2, text: "&lt;ol&gt", correct: true },
            { id: 3, text: "&lt;li&gt", correct: false },
            { id: 4, text: "&lt;list&gt", correct: false },
        ],
    },

    {
        question: "Qual propriedade CSS centraliza um texto?",
        answers: [
            { id: 1, text: "text-align: center;", correct: true },
            { id: 2, text: "align-text: center;", correct: false },
            { id: 3, text: "center-text: true;", correct: false },
            { id: 4, text: "text-center: yes;", correct: false },
        ],
    },

    {
        question: "Qual operador JavaScript é usado para comparação estrita?",
        answers: [
            { id: 1, text: "==", correct: false },
            { id: 2, text: "===", correct: true },
            { id: 3, text: "!=", correct: false },
            { id: 4, text: "=", correct: false },
        ],
    },

    {
        question: "Qual atributo HTML é usado para definir um campo obrigatório?",
        answers: [
            { id: 1, text: "required", correct: true },
            { id: 2, text: "mandatory", correct: false },
            { id: 3, text: "validate", correct: false },
            { id: 4, text: "obligatory", correct: false },
        ],
    },

    {
        question: "Qual propriedade CSS altera a cor de fundo?",
        answers: [
            { id: 1, text: "color", correct: false },
            { id: 2, text: "background-color", correct: true },
            { id: 3, text: "bgcolor", correct: false },
            { id: 4, text: "background", correct: false },
        ],
    },

    {
        question: "Qual método JavaScript adiciona um item ao final de um array?",
        answers: [
            { id: 1, text: "push()", correct: true },
            { id: 2, text: "add()", correct: false },
            { id: 3, text: "append()", correct: false },
            { id: 4, text: "insert()", correct: false },
        ],
    },
];

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {

    const oldChart = document.getElementById("score-chart");
    if (oldChart) {
        oldChart.remove();
    }

    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Próxima";
    showQuestion();
}

function resetState() {
    nextButton.style.display = "none";
    while (answersElement.firstChild) {
        answersElement.removeChild(answersElement.firstChild);
    }
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.dataset.id = answer.id;
        button.classList.add("btn");
        button.addEventListener("click", selectAnswer);
        answersElement.appendChild(button);
    })
}

function selectAnswer(e) {
    answers = questions[currentQuestionIndex].answers;
    const correctAnswer = answers.filter((answer) => answer.correct === true)[0];

    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.id == correctAnswer.id;
    if (isCorrect) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("incorrect");
    }
    Array.from(answersElement.children).forEach((button) => {
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();

    const porcentage = ((score / questions.length) * 100).toFixed(2);
    if (porcentage >= 80) {
        porcentageTexto = "Excelente!";
    }
    if (porcentage >= 50 && porcentage <= 79) {
        porcentageTexto = "Bom desempenho!";
    }
    if (porcentage <=  50) {
        porcentageTexto = "Precisa melhorar!";
    }

    questionElement.innerHTML = `Parabéns ${nome}! Você pontuou ${score} de ${questions.length}! (${porcentage}%) - ${porcentageTexto}`;
    
    const canvas = document.createElement("canvas");
    canvas.id = "score-chart";
    canvas.width = 300;
    canvas.height = 300;

    questionElement.parentNode.insertBefore(canvas, nextButton);

    const ctx = document.getElementById("score-chart");
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Corretas', 'Incorretas'],
            datasets: [{
                label: 'Pontuação',
                data: [score, questions.length - score],
                backgroundColor: ['#4caf50', '#f44336']
            }]
        }
    });

    nextButton.innerHTML = "Reiniciar";
    nextButton.style.display = "block";
}

function bandleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        bandleNextButton();
    } else {
        startQuiz();
    }
});
 
startQuiz();