
// Les bonnes réponses
var bonnesReponses = [
    "A", "B", "A", "B", "A", "B",
    "B", "B", "A", "B", "B", "A"
];

// Fonction pour corriger le quiz
function corrigerQuiz() {

    var score = 0;

    // Parcourir toutes les questions
    for (var i = 0; i < bonnesReponses.length; i++) {

        var choix = document.forms["quizForm"]["q" + (i + 1)];

        // Vérifier la réponse choisie
        for (var j = 0; j < choix.length; j++) {

            if (choix[j].checked == true &&
                choix[j].value == bonnesReponses[i]) {

                score = score + 1;
            }
        }
    }

    // Afficher le résultat
    document.getElementById("score").textContent =
        "Votre score : " + score + " / " + bonnesReponses.length;

    // Afficher un message selon le score
    var message = "";

    if (score >= 10) {
        message = "Excellent ! Bravo pour votre résultat.";
    }
    else if (score >= 7) {
        message = "Très bien ! Continuez vos efforts.";
    }
    else if (score >= 5) {
        message = "Bon travail ! Vous pouvez encore progresser.";
    }
    else {
        message = "Continuez à apprendre et à vous entraîner !";
    }

    document.getElementById("messageScore").textContent = message;

    document.getElementById("resultat").style.display = "block";
}

// Fonction pour recommencer le quiz
function recommencerQuiz() {

    document.forms["quizForm"].reset();

    document.getElementById("resultat").style.display = "none";
}
