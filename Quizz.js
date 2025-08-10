const answer_container = document.getElementById("answer-container");
const question_container = document.getElementById("question-container");
const next_question_container = document.getElementById(
  "next-question-container"
);
const main_page = document.getElementById("main-page");

let page = 0; //page number to track the quiz number
let score = 0; //variable to track the total score

//Objects to store the quiz informtion
const quiz1 = {
  question: "What is the correct syntax to declare a variable in JavaScript?",
  answers: [
    "let myVarible;",
    "let = myVariable;",
    "let myVariable",
    "myVarible let;",
  ],
  correctAnswer: "let myVarible;",
};

const quiz2 = {
  question: "Which array method adds an element to the end of an array?",
  answers: ["push()", "pop()", "shift()", "unshift()"],
  correctAnswer: "push()",
};

const quiz3 = {
  question: "How do you write a conditional statement in JavaScript?",
  answers: [
    "if(condition){}",
    "if condition{}",
    "if condition then {}",
    "if{condition}",
  ],
  correctAnswer: "if(condition){}",
};

const quiz4 = {
  question:
    "Which loop will execute at least once even if the condition is false?",
  answers: ["for loop", "while loop", "do...while loop", "foreach loop"],
  correctAnswer: "do...while loop",
};

const quiz5 = {
  question: "How do you create an array in JavaScript?",
  answers: ["var arr = [];", "var arr = {};", "var arr = ();", "var arr = <>;"],
  correctAnswer: "var arr = [];",
};

let quizArray = []; //array to hold the quiz objects

//Add quiz objects in the quizArray
quizArray.push(quiz1);
quizArray.push(quiz2);
quizArray.push(quiz3);
quizArray.push(quiz4);
quizArray.push(quiz5);

function main(quizArray) {
  //Reshuffle the answers arrays in Quizz objects
  const indexArray = [0, 1, 2, 3];
  const randomArrayIndex = [];

  while (indexArray.length > 0) {
    const index = Math.floor(Math.random() * indexArray.length);
    randomArrayIndex.push(indexArray[index]);
    indexArray.splice(index, 1); // remove selected number to avoid repeats
  }

  //Clear the html elements and repopulte the new html elements
  //every time we go to the next question
  main_page.innerHTML = "";
  answer_container.innerHTML = "";
  question_container.innerHTML = "";
  next_question_container.innerHTML = "";

  const title = document.createElement("h1");
  title.style.textAlign = "center";
  title.innerText = "JavaScript Fundamentals Quiz";
  main_page.appendChild(title);

  const newBtn1 = document.createElement("button");
  newBtn1.id = "a1";
  newBtn1.classList.add("w-auto");
  let answerArrayIndex = randomArrayIndex[0];
  newBtn1.innerText = quizArray[page].answers[answerArrayIndex];
  answer_container.appendChild(newBtn1);

  const newBtn2 = document.createElement("button");
  newBtn2.id = "a2";
  newBtn2.classList.add("w-auto");
  answerArrayIndex = randomArrayIndex[1];
  newBtn2.innerText = quizArray[page].answers[answerArrayIndex];
  answer_container.appendChild(newBtn2);

  const newBtn3 = document.createElement("button");
  newBtn3.id = "a3";
  newBtn3.classList.add("w-auto");
  answerArrayIndex = randomArrayIndex[2];
  newBtn3.innerText = quizArray[page].answers[answerArrayIndex];
  answer_container.appendChild(newBtn3);

  const newBtn4 = document.createElement("button");
  newBtn4.id = "a4";
  newBtn4.classList.add("w-auto");
  answerArrayIndex = randomArrayIndex[3];
  newBtn4.innerText = quizArray[page].answers[answerArrayIndex];
  answer_container.appendChild(newBtn4);

  const newQuestion = document.createElement("p");
  newQuestion.id = "question";
  newQuestion.classList.add("text-primary");
  newQuestion.textContent = quizArray[page].question;
  question_container.appendChild(newQuestion);

  const nextQBtn = document.createElement("button");
  nextQBtn.id = "next-question-button";
  nextQBtn.classList.add("w-auto");
  nextQBtn.innerText = "Next Question";
  nextQBtn.disabled = true;
  next_question_container.appendChild(nextQBtn);

  const question_1 = document.getElementById("question");
  const btn_1 = document.getElementById("a1");
  const btn_2 = document.getElementById("a2");
  const btn_3 = document.getElementById("a3");
  const btn_4 = document.getElementById("a4");
  const next_question = document.getElementById("next-question-button");
  btn_1.addEventListener("click", () => check1(question_1, quizArray));
  btn_2.addEventListener("click", () => check2(question_1, quizArray));
  btn_3.addEventListener("click", () => check3(question_1, quizArray));
  btn_4.addEventListener("click", () => check4(question_1, quizArray));
  next_question.addEventListener("click", () => nextQuestion(quizArray));

  function check1(question_1, quizArray) {
    let quizz_a1; //variable to store the correct answer

    //Get the correct answer from the quiz object based on the question
    for (let i = 0; i < quizArray.length; i++) {
      if (question_1.innerText == quizArray[i].question) {
        quizz_a1 = quizArray[i].correctAnswer;
      }
    }

    //Check if the first button has the correct answer and change the color accordingly
    if (btn_1.innerText == quizz_a1) {
      btn_1.style.backgroundColor = "green";
      score++;
    } else {
      btn_1.style.backgroundColor = "red";
      let btns = [];
      btns.push(btn_2);
      btns.push(btn_3);
      btns.push(btn_4);
      for (let j = 0; j < btns.length; j++) {
        if (btns[j].innerText == quizz_a1) {
          btns[j].style.backgroundColor = "green";
          break;
        }
      }
    }
    btn_1.disabled = true;
    btn_2.disabled = true;
    btn_3.disabled = true;
    btn_4.disabled = true;
    if (page == 4) {
      lastQuiz();
    } else {
      next_question.disabled = false;
    }
  }

  function check2(question_1, quizArray) {
    let quizz_a1;
    for (let i = 0; i < quizArray.length; i++) {
      if (question_1.innerText == quizArray[i].question) {
        quizz_a1 = quizArray[i].correctAnswer;
      }
    }
    if (btn_2.innerText == quizz_a1) {
      btn_2.style.backgroundColor = "green";
      score++;
    } else {
      btn_2.style.backgroundColor = "red";
      let btns = [];
      btns.push(btn_1);
      btns.push(btn_3);
      btns.push(btn_4);
      for (let j = 0; j < btns.length; j++) {
        if (btns[j].innerText == quizz_a1) {
          btns[j].style.backgroundColor = "green";
          break;
        }
      }
    }
    btn_1.disabled = true;
    btn_2.disabled = true;
    btn_3.disabled = true;
    btn_4.disabled = true;
    if (page == 4) {
      lastQuiz();
    } else {
      next_question.disabled = false;
    }
  }

  function check3(question_1, quizArray) {
    let quizz_a1;
    for (let i = 0; i < quizArray.length; i++) {
      if (question_1.innerText == quizArray[i].question) {
        quizz_a1 = quizArray[i].correctAnswer;
      }
    }
    if (btn_3.innerText == quizz_a1) {
      btn_3.style.backgroundColor = "green";
      score++;
    } else {
      btn_3.style.backgroundColor = "red";
      let btns = [];
      btns.push(btn_1);
      btns.push(btn_2);
      btns.push(btn_4);
      for (let j = 0; j < btns.length; j++) {
        if (btns[j].innerText == quizz_a1) {
          btns[j].style.backgroundColor = "green";
          break;
        }
      }
    }
    btn_1.disabled = true;
    btn_2.disabled = true;
    btn_3.disabled = true;
    btn_4.disabled = true;
    if (page == 4) {
      lastQuiz();
    } else {
      next_question.disabled = false;
    }
  }

  function check4(question_1, quizArray) {
    let quizz_a1;
    for (let i = 0; i < quizArray.length; i++) {
      if (question_1.innerText == quizArray[i].question) {
        quizz_a1 = quizArray[i].correctAnswer;
      }
    }
    if (btn_4.innerText == quizz_a1) {
      btn_4.style.backgroundColor = "green";
      score++;
    } else {
      btn_4.style.backgroundColor = "red";
      let btns = [];
      btns.push(btn_1);
      btns.push(btn_2);
      btns.push(btn_3);
      for (let j = 0; j < btns.length; j++) {
        if (btns[j].innerText == quizz_a1) {
          btns[j].style.backgroundColor = "green";
          break;
        }
      }
    }
    btn_1.disabled = true;
    btn_2.disabled = true;
    btn_3.disabled = true;
    btn_4.disabled = true;
    if (page == 4) {
      lastQuiz();
    } else {
      next_question.disabled = false;
    }
  }

  //Show the total score
  function lastQuiz() {
    next_question.innerText = "Show Result";
    next_question.id = "show-result";
    next_question.disabled = false;

    const showResult = document.getElementById("show-result");
    showResult.addEventListener("click", () => {
      main_page.innerHTML = "";
      answer_container.innerHTML = "";
      question_container.innerHTML = "";
      next_question_container.innerHTML = "";

      const yourScore = document.createElement("h1");
      yourScore.innerText = "Your Score";
      yourScore.style.textAlign = "center";
      main_page.appendChild(yourScore);

      const showScore = document.createElement("p");
      let message = "out of 5";
      scoreStr = score;
      score = 0;
      page = 0;
      let scoreString = String(scoreStr);
      let combinedString = scoreString + " " + message;
      showScore.innerText = combinedString;
      showScore.style.textAlign = "center";
      main_page.appendChild(showScore);

      const restartQuiz = document.createElement("button");
      restartQuiz.id = "restart-quiz";
      restartQuiz.classList.add("w-auto");
      restartQuiz.innerText = "Restart Quiz";
      next_question_container.appendChild(restartQuiz);

      const restart = document.getElementById("restart-quiz");
      restart.addEventListener("click", () => main(quizArray));
    });
  }

  function nextQuestion(quizArray) {
    //track the quiz number
    page++;
    main(quizArray);
  }
}

//Main function to start the quiz
main(quizArray);
