// ======================= functions ======================

// -------------------- question count --------------------
function quesCountUpdate() {
    currentQues.innerText = quesCount;
    quesCount++;
}

// --------------------- Final Result --------------------
function finalResult() {
    progressBar.width = `100%`;
    result.innerText = correct;

    let correctPercent = (correct / 10) * 100;
    document.documentElement.style.setProperty('--currectAns', `${correctPercent}%`);

    setTimeout(() => {
        instruction.innerText = 'Click Anywhere to Continue';
        quesCount = 1;
        correct = 0;
        percent = 0;
        const goHome = () => {
            quizPlace.display = 'none';
            resultContainer.display = 'none';
            modeChoose.display = 'block';
            instruction.innerText = '';
            progressBar.width = `0%`;
            document.removeEventListener('click', goHome);
        };

        document.addEventListener('click', goHome);
    }, 2000);

    resultContainer.display = 'block';
}

// -------------------- answer Check --------------------
function ansCheck(boxName, optionName, mode, randNum, ques, option) {
    console.log('answwerwork')
    if (check) return;
    check = true;

    if (optionName.innerText === mode[randNum]) {
        boxName.classList.add('valid');
        boxName.children[0].classList.add('valid');
        correct++;
    }
    else {
        boxName.classList.remove('valid', 'invalid');
        boxName.classList.add('invalid');
        boxName.children[0].classList.add('invalid');
    }
    progressBar.width = `${percent}%`;

    setTimeout(() => {
        boxName.children[0].classList.remove('valid', 'invalid');
        boxName.classList.remove('valid', 'invalid');
        check = false;
        mainFunction(ques, option, mode);
    }, 1000);
}

// -------------------- main function --------------------

function mainFunction(ques, option, ans) {
    console.log('mainwork')
    percent += 10;

    if (numArr.length === 0) {
        finalResult();
        return;
    }

    modeChoose.display = 'none';
    quizPlace.display = 'block';
    console.log(quizPlace.display, '    quiz')
    console.log(modeChoose.display, '     mode')

    randNum = numArr[Math.floor(Math.random() * numArr.length)];
    let indRemove = numArr.indexOf(randNum);
    numArr.splice(indRemove, 1);

    quesCountUpdate();

    newQues = ques;
    newOption = option;
    newAns = ans;

    quesArea.textContent = ques[randNum];
    optionA.innerText = option[randNum][0];
    optionB.innerText = option[randNum][1];
    optionC.innerText = option[randNum][2];
    optionD.innerText = option[randNum][3];
}


// ======================== init ========================

//------------------- style --------------------
let modeChoose = document.getElementById('modeChoose').style;
let quizPlace = document.getElementById('quizPlace').style;
let progressBar = document.getElementById('progressBar').style, percent = 0;

// -------------------- req --------------------
let quesCount, check = false, numArr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], randNum = 0, newQues = [], newOption = [], newAns = [];

// -------------------- buttons --------------------
let currentQues = document.getElementById('currentQues');
let quesArea = document.getElementById('quesArea');

let boxA = document.getElementById('option_A');
let boxB = document.getElementById('option_B');
let boxC = document.getElementById('option_C');
let boxD = document.getElementById('option_D');

let optionA = document.getElementById('option_A_cho');
let optionB = document.getElementById('option_B_cho');
let optionC = document.getElementById('option_C_cho');
let optionD = document.getElementById('option_D_cho');

// ---------------------- for result -------------------------
let correct = 0;
let resultContainer = document.getElementById('finalResultContainer').style;
let result = document.getElementById('correctAnsNum');
let instruction = document.getElementById('instruction');


// ======================== Load Event ========================
window.onload = function () {
    modeChoose.display = 'block';
    modeChoose.scale = '1';
    quesCount = 1;
    correct = 0;

    boxA.addEventListener('click', function () {
        ansCheck(boxA, optionA, newAns, randNum, newQues, newOption);
    });
    boxB.addEventListener('click', function () {
        ansCheck(boxB, optionB, newAns, randNum, newQues, newOption);
    });
    boxC.addEventListener('click', function () {
        ansCheck(boxC, optionC, newAns, randNum, newQues, newOption);
    });
    boxD.addEventListener('click', function () {
        ansCheck(boxD, optionD, newAns, randNum, newQues, newOption);
    });
};

// ============ Quiz Start Buttons ============
document.getElementById('htmlBut').addEventListener('click', function () {
    numArr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    quesCount = 1;
    mainFunction(quesHTML, optionHTML, ansHTML);
    console.log('work')
});

document.getElementById('cssBut').addEventListener('click', function () {
    numArr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    quesCount = 1;
    mainFunction(quesCSS, optionCSS, ansCSS);
});

document.getElementById('jsBut').addEventListener('click', function () {
    numArr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    quesCount = 1;
    mainFunction(quesJS, optionJS, ansJS);
});

document.getElementById('accessBut').addEventListener('click', function () {
    numArr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    quesCount = 1;
    mainFunction(quesAccess, optionAccess, ansAccess);
});


document.getElementById('submit').addEventListener('click', function () {
    finalResult();
});

// ======================== datas ========================

// -------------------------- HTML --------------------------
let quesHTML = [
    "What does HTML stand for?",
    "Which tag is used to define the document type in HTML5?",
    "Which HTML tag is used to create a form?",
    "Which HTML tag is used for the largest heading?",
    "Which HTML tag is used to create a hyperlink?",
    "Which attribute is used to provide a unique name to an HTML element?",
    "Which attribute is used to disable an input field?",
    "Which tag is for an image?",
    "What is the correct tag for a line break?",
    "Which attribute ensures an input field must be filled out before submitting a form?"
];

let optionHTML = [
    ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "High Text Making Language", "Hyper Text Marketing Language"],
    ["html", "head", "Doctype", "body"],
    ["<input>", "<form>", "<action>", "<submit>"],
    ["<h1>", "<h6>", "<head>", "<big>"],
    ["<href>", "<link>", "<anchor>", "<a>"],
    ["class", "name", "unique", "id"],
    ["inactive", "disabled", "readonly", "off"],
    ["<picture>", "<src>", "<img>", "<image>"],
    ["<newline>", "<break>", "<br>", "<line>"],
    ["needed", "required", "validate", "must"]
];

let ansHTML = ["Hyper Text Markup Language", "Doctype", "<form>", "<h1>", "<a>", "id", "disabled", "<img>", "<br>", "required"];

// -------------------------- CSS --------------------------
let quesCSS = [
    "What does CSS stand for?",
    "Which property is used to change the background color?",
    "Which CSS property controls the text size?",
    "Which value is used to position an element relative to its normal position?",
    "Which property is used to change the font of an element?",
    "How do you make a list appear horizontally?",
    "Which property is used to make text bold in CSS?",
    "How do you apply a style to all <p> elements?",
    "Which CSS property adds space inside an element’s border?",
    "What does the z-index property do?"
];

let optionCSS = [
    ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"],
    ["color", "bgcolor", "background-color", "backgroundImage"],
    ["font-style", "text-style", "font-size", "text-size"],
    ["absolute", "relative", "fixed", "static"],
    ["text-style", "font-family", "font-style", "font-weight"],
    ["list-orientation: horizontal;", "display: inline;", "display: list-inline;", "list-style-type: none;"],
    ["font-weight: bold;", "text-style: bold;", "font: bold;", "text-weight: bold;"],
    ["p.all", "*p", "p", ".p"],
    ["margin", "border", "padding", "spacing"],
    ["Controls the font size", "Changes the order of elements", "Controls stacking order of elements", "Defines the zoom level"]
];

let ansCSS = ["Cascading Style Sheets", "background-color", "font-size", "relative", "font-family", "display: inline;", "font-weight: bold;", "p", "padding", "Controls stacking order of elements"];

// -------------------------- JS --------------------------
let quesJS = [
    "What does JS stand for?",
    "Which symbol is used for comments in JavaScript?",
    "Which keyword declares a variable in JS?",
    "How do you write 'Hello World' in an alert box?",
    "Which operator is used to assign a value?",
    "What will `typeof null` return?",
    "Which method converts JSON to a JavaScript object?",
    "What is the correct way to write a function in JS?",
    "Which keyword is used to define a constant variable?",
    "What does `NaN` stand for?"
];

let optionJS = [
    ["JavaStyle", "JavaScript", "JustScript", "JScript"],
    ["//", "#", "<!--", "**"],
    ["var", "define", "int", "const"],
    ["msg('Hello World')", "alert('Hello World')", "message('Hello World')", "alertBox('Hello World')"],
    ["=", "==", "===", "=>"],
    ["null", "undefined", "object", "boolean"],
    ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "convert.JSON()"],
    ["function myFunc()", "define myFunc()", "fun:myFunc()", "method myFunc()"],
    ["let", "constant", "const", "static"],
    ["Not a Number", "New and Null", "No assigned Name", "None as Number"]
];

let ansJS = ["JavaScript", "//", "var", "alert('Hello World')", "=", "object", "JSON.parse()", "function myFunc()", "const", "Not a Number"];


let quesAccess = [
    "Which HTML attribute is used to provide an accessible label for screen readers?",
    "What does WCAG stand for?",
    "Which ARIA role indicates a button element?",
    "Which tag is used to group form controls and labels together?",
    "What is the purpose of the `alt` attribute on images?",
    "Which HTML element improves navigation for screen reader users?",
    "Which landmark role represents the main content of the page?",
    "How can you make a non-semantic element (like <div>) accessible as a button?",
    "What does the `tabindex=\"0\"` attribute do?",
    "Which attribute is used to describe the state of UI components (like expanded/collapsed)?"
];

let optionAccess = [
    ["title", "aria-label", "alt", "label"],
    ["Web Content Accessibility Guidelines", "Web Compliance and Accessibility Group", "World Consortium for Accessible Guidelines", "Website Coding and Graphics"],
    ["button", "role='click'", "role='button'", "aria-role='button'"],
    ["<fieldset>", "<section>", "<group>", "<container>"],
    ["To make the image look better", "To add a caption", "To describe the image for screen readers", "To create an image title"],
    ["<div>", "<span>", "<nav>", "<hr>"],
    ["role='section'", "role='body'", "role='main'", "role='content'"],
    ["Add tabindex only", "role='button' and add keyboard support", "Just use CSS", "aria-label only"],
    ["Removes from tab order", "Makes the element not focusable", "Makes the element focusable via keyboard", "Disables the element"],
    ["aria-label", "aria-expanded", "aria-role", "aria-checked"]
];

let ansAccess = ["aria-label", "Web Content Accessibility Guidelines", "role='button'", "<fieldset>", "To describe the image for screen readers", "<nav>", "role='main'", "role='button' and add keyboard support", "Makes the element focusable via keyboard", "aria-expanded"];