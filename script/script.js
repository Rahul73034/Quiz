// step 1 : making array of object for storing question and answer 
const quizData = [
    { question: "What does HTML stand for?", options: ["Hypertext Markup Language", "Hyper Transfer Markup Language", "Hypertext Machine Language", "None of these"], correct: 0 },
    { question: "Which tag is used to link a JavaScript file in HTML?", options: ["<script>", "<link>", "<style>", "<js>"], correct: 0 },
    { question: "Which symbol is used for single-line comments in JavaScript?", options: ["//", "/* */", "#", "<!-- -->"], correct: 0 },
    { question: "Which of the following is NOT a programming language?", options: ["Python", "C++", "HTML", "Java"], correct: 2 },
    { question: "Which function is used to print in JavaScript?", options: ["cout", "printf", "System.out.println", "console.log"], correct: 3 }
];

// step 2 : variable initialization
    const quiz = document.querySelector("#quiz");
    const ansElem = document.querySelectorAll(".answer");
    const [questionElem,option_1,option_2,option_3,option_4] = document.querySelectorAll("#question, #option_1, #option_2, #option_3, #option_4")
    const submitBtn = document.getElementById("submit");
    
    let currentQuiz = 0;
    let score = 0;

 // step 3 : load quiz function

    const loadQuiz = () => {
        const {question, options} = quizData[currentQuiz];
        // console.log(question);
        // console.log(options);

        questionElem.textContent = question;

        options.forEach((curElem,index) => (window[`option_${index + 1}`].textContent = curElem));
             
        }    

    loadQuiz();  //calling loadQuiz function


// step 4 : get selected answer function on button click 

const getSelectedItem = () => {
    // let ansIndex = 0;        //method 1 for acessing index of selected option
    //  ansElem.forEach((currElem,index) => {
    //     if(currElem.checked){   //jo bhi element checked hoga tb ye block execute krega...
    //         ansIndex = index;  // acessing selected option...
    //     }
    //  }); 
    // return ansIndex;

    //method 2 for acessing index of selected option
    let answerElement = Array.from(ansElem);  // converting object to array for running findIndex function...
    return answerElement.findIndex((currElem) => currElem.checked);
}

submitBtn.addEventListener('click', () => {
    const selectedOptionIndex = getSelectedItem();   // getting selected answer index
    // console.log(selectedOptionIndex); 


  if(selectedOptionIndex === quizData[currentQuiz].correct){
    score++;
  }

  //check if answer is selected or not if not than show alert
  const errorMsg = document.querySelector(".error");
  const isAnySelected = Array.from(ansElem).some(radio => radio.checked);
    if (!isAnySelected) {
        errorMsg.textContent = "Please select an option!"
        errorMsg.classList.add("show");
        errorMsg.classList.remove("hide");
        // alert("Please select an answer first!");
        return;
    }else{
        errorMsg.textContent = "";
        errorMsg.classList.add("hide");
        errorMsg.classList.remove("show");
    }

  // showing new quesiton 
  currentQuiz++;

  if(currentQuiz < quizData.length){
    document.querySelectorAll('input[type="radio"]').forEach(radio => radio.checked = false); // for disselecting answer for new question...
    loadQuiz();
  }else{
    quiz.innerHTML = `<div class="result">
        <h2>🏆 Your Score : ${score}/${quizData.length} Correct Answer</h2>
        <button class="reload-button" onclick="location.reload()">Play Again 🔁</button>
        <div class="footer">
               <p>©2025 Ankit Joshi.All Rights Reserved.</p>
               <a href="https://www.instagram.com/ankit.joshi26/" target="_blank"><i class="fa-brands fa-instagram"></i></a>
             </div>
    </div>`;
  }
});