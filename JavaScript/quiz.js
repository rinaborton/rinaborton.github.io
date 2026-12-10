function submitQuiz() {
    var q1 = document.querySelector('input[name="q1"]:checked');
    var q2 = document.querySelector('input[name="q2"]:checked');
    var q3 = document.querySelector('input[name="q3"]:checked');
    var q4 = document.querySelector('input[name="q4"]:checked');

    if (!q1 || !q2 || !q3 || !q4) {
        alert("Please answer all the questions before submitting.");
        return;
    }

    document.getElementById("quiz").hidden = true;
    document.getElementById("result").hidden = false;
}