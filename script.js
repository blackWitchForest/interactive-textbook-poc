
const textbookData = {
    "chapters": [
        {
            "title": "Chapter 1: Introduction to Calculus",
            "content": [
                {
                    "type": "markdown",
                    "content": "This chapter introduces the fundamental concepts of calculus."
                },
                {
                    "type": "latex",
                    "content": "The limit of a function is a fundamental concept in calculus and analysis concerning the behavior of that function near a particular input. The formal definition is: $\\lim_{x \\to c} f(x) = L$"
                },
                {
                    "type": "multiple-choice",
                    "question": "What is the derivative of $x^2$?",
                    "options": ["$2x$", "$x$", "$x^3$"],
                    "answer": "$2x$"
                },
                {
                    "type": "fill-in-the-blank",
                    "question": "The integral of $2x$ is [ ].",
                    "answer": "$x^2 + C$"
                },
                {
                    "type": "java-programming",
                    "problem": "Write a program that prints 'Hello, World!' to the console.",
                    "solution": "public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}"
                }
            ]
        }
    ]
};

function renderContent() {
    const textbookContainer = document.getElementById('textbook-container');
    const chapter = textbookData.chapters[0];
    const contentHtml = chapter.content.map(block => {
        if (block.type === 'markdown' || block.type === 'latex') {
            return marked.parse(block.content);
        } else if (block.type === 'multiple-choice') {
            return renderMultipleChoice(block);
        } else if (block.type === 'fill-in-the-blank') {
            return renderFillInTheBlank(block);
        } else if (block.type === 'java-programming') {
            return renderJavaProgramming(block);
        }
    }).join('');

    textbookContainer.innerHTML = `<h1>${chapter.title}</h1>${contentHtml}`;
    renderMathInElement(textbookContainer, {
        delimiters: [
            {left: "$$", right: "$$", display: true},
            {left: "$", right: "$", display: false}
        ]
    });
    addEventListeners();
}

function renderMultipleChoice(exercise) {
    const optionsHtml = exercise.options.map(option =>
        `<button class="option" data-answer="${exercise.answer}">${option}</button>`
    ).join('');
    return `
        <div class="exercise">
            <p>${exercise.question}</p>
            ${optionsHtml}
            <p class="feedback"></p>
        </div>
    `;
}

function renderFillInTheBlank(exercise) {
    return `
        <div class="exercise">
            <p>${exercise.question.replace('[ ]', '<input type="text" class="blank">')}</p>
            <button class="check-btn" data-answer="${exercise.answer}">Check</button>
            <p class="feedback"></p>
        </div>
    `;
}

function renderJavaProgramming(exercise) {
    return `
        <div class="exercise">
            <p>${exercise.problem}</p>
            <textarea class="code-editor" rows="10"></textarea>
            <button class="run-btn" data-solution="${exercise.solution}">Run</button>
            <pre class="output"></pre>
        </div>
    `;
}

function addEventListeners() {
    document.querySelectorAll('.option').forEach(button => {
        button.addEventListener('click', () => checkAnswer(button));
    });
    document.querySelectorAll('.check-btn').forEach(button => {
        button.addEventListener('click', () => checkFillInTheBlank(button));
    });
    document.querySelectorAll('.run-btn').forEach(button => {
        button.addEventListener('click', () => runJavaCode(button));
    });
}

function checkAnswer(button) {
    const correctAnswer = button.dataset.answer;
    const feedback = button.parentElement.querySelector('.feedback');
    if (button.textContent === correctAnswer) {
        feedback.textContent = "Correct!";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "Incorrect. Try again.";
        feedback.style.color = "red";
    }
}

function checkFillInTheBlank(button) {
    const correctAnswer = button.dataset.answer;
    const input = button.parentElement.querySelector('.blank');
    const feedback = button.parentElement.querySelector('.feedback');
    if (input.value === correctAnswer) {
        feedback.textContent = "Correct!";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "Incorrect. Try again.";
        feedback.style.color = "red";
    }
}

function runJavaCode(button) {
    const editor = button.parentElement.querySelector('.code-editor');
    const output = button.parentElement.querySelector('.output');
    // A real implementation would use a transpiler. For this prototype, we'll just check for keywords.
    if (editor.value.includes("System.out.println") && editor.value.includes("Hello, World!")) {
        output.textContent = "Hello, World!";
    } else {
        output.textContent = "Compilation error. Check your code.";
    }
}


// Ensure libraries are loaded before rendering
window.onload = function() {
    if (typeof marked !== 'undefined' && typeof katex !== 'undefined') {
        renderContent();
    } else {
        // Handle the case where libraries are not loaded
        console.error("Markdown and/or LaTeX rendering libraries not loaded.");
    }
};