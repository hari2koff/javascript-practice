const questions = [];

const question1 = {
    category: "JavaScript",
    question: "Which keyword is used to declare a constant variable?",
    choices: ["let", "const", "var"],
    answer: "const",
};

const question2 = {
    category: "JavaScript",
    question: "What does typeof return for an array?",
    choices: ["array", "object", "list"],
    answer: "object",
};

const question3 = {
    category: "JavaScript",
    question: "Which method adds an element to the end of an array?",
    choices: ["push()", "pop()", "shift()"],
    answer: "push()",
};

const question4 = {
    category: "JavaScript",
    question: "What is the result of 5 === '5'?",
    choices: ["true", "false", "undefined"],
    answer: "false",
};

const question5 = {
    category: "JavaScript",
    question: "Which operator is used for the spread syntax?",
    choices: ["...", "&&", "??"],
    answer: "...",
};

questions.push(question1,question2,question3,question4,question5);

function getRandomQuestion (questions) {
    let randomIndex = Math.floor(Math.random() * 5);
    return questions[randomIndex];

}

function getRandomComputerChoice (choices){
    let randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}


let computerSelectedQuestion = getRandomQuestion(questions);

let computerSelectedChoice = getRandomComputerChoice(computerSelectedQuestion.choices);

function getResults (computerSelectedQuestion,computerSelectedChoice){
    if(computerSelectedQuestion.answer == computerSelectedChoice){
        return "The computer's choice is correct!";
    }else {
        return `The computer's choice is wrong. The correct answer is: ${computerSelectedQuestion.answer}`;
    }

}

