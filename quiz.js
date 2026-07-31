// Get saved data
const category = localStorage.getItem("category");
const language = localStorage.getItem("language") || "en";
const savedTheme = localStorage.getItem("theme") || "light";


// Apply Theme
if(savedTheme === "dark"){
    document.body.classList.add("dark");
}


// Category names in different languages
const categoryText = {

    en:{
        "General Knowledge":"🌍 General Knowledge",
        "Computer Science":"💻 Computer Science",
        "Mathematics":"➗ Mathematics",
        "Science":"🔬 Science",
        "Hindi":"📖 Hindi"
    },

    hi:{
        "General Knowledge":"🌍 सामान्य ज्ञान",
        "Computer Science":"💻 कंप्यूटर विज्ञान",
        "Mathematics":"➗ गणित",
        "Science":"🔬 विज्ञान",
        "Hindi":"📖 हिन्दी"
    },

    od:{
        "General Knowledge":"🌍 ସାଧାରଣ ଜ୍ଞାନ",
        "Computer Science":"💻 କମ୍ପ୍ୟୁଟର ବିଜ୍ଞାନ",
        "Mathematics":"➗ ଗଣିତ",
        "Science":"🔬 ବିଜ୍ଞାନ",
        "Hindi":"📖 ହିନ୍ଦୀ"
    }

};


// Show Category Name
document.getElementById("categoryTitle").innerText =
categoryText[language][category] || category;



// Questions
const quizQuestions = questions;


let currentQuestion = 0;
let score = 0;


// 15 minutes
let timeLeft = 900;



document.getElementById("total").innerText =
quizQuestions.length;



loadQuestion();




// TIMER

const timer = setInterval(()=>{


    timeLeft--;


    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;


    document.getElementById("time").innerText =
    (minutes < 10 ? "0"+minutes : minutes)
    +
    ":"
    +
    (seconds < 10 ? "0"+seconds : seconds);



    if(timeLeft <= 0){

        clearInterval(timer);

        finishQuiz();

    }


},1000);






function loadQuestion(){


    if(currentQuestion >= quizQuestions.length){

        finishQuiz();

        return;

    }



    const q = quizQuestions[currentQuestion];



    document.getElementById("current").innerText =
    currentQuestion + 1;



    // Question language
    document.getElementById("question").innerText =
    q.question[language];



    const optionsDiv =
    document.getElementById("options");


    optionsDiv.innerHTML = "";



    q.options[language].forEach((option,index)=>{


        let btn = document.createElement("button");


        btn.className="option";


        btn.innerText = option;



        btn.onclick=function(){


            document.querySelectorAll(".option")
            .forEach(b=>{
                b.disabled=true;
            });



            if(index === q.answer){


                btn.style.background="green";

                score++;


            }
            else{


                btn.style.background="red";


                document.querySelectorAll(".option")
                .forEach((b,i)=>{


                    if(i===q.answer){

                        b.style.background="green";

                    }


                });


            }


        };



        optionsDiv.appendChild(btn);


    });


}





document.getElementById("nextBtn").onclick=function(){


    currentQuestion++;


    loadQuestion();


};






function finishQuiz(){


    localStorage.setItem(
        "score",
        score
    );


    localStorage.setItem(
        "total",
        quizQuestions.length
    );


    window.location.href="result.html";


}