let step = 1;
const question = document.getElementById("question") ;
const yes = document.getElementById("yes") ;
const no = document.getElementById("no") ;
function restart() {
    step =1;
    question.textContent = "Is there trash at the door?";
    yes.hidden = false;
    no.hidden = false;
}
function answer(value){
if (step=== 1) {
    if (value) {
        finish ("ACTION REQUIRED: Take out the trash!");
    } else {
        step = 2;
        question.textContent = "Is there trash in the kitchen?";
    }
}else if (step ===2) {
    if (value) {
        finish ("ACTION REQUIRED: Take out the kitchen trash!");
    } else {
        finish ("NO ACTION REQUIRED: You may return to your computer.");

    }
}
}
function finish (message) {
    question.textContent = message;
    yes.hidden = true;
    no.hidden = true;
}
restart();
