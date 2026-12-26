
// Fonction pour envoyer le message
function envoyer() {

    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var sujet = document.getElementById("sujet").value;
    var message = document.getElementById("message").value;

    // Vérifier le nom
    if (nom.length < 2) {
        alert("Veuillez saisir votre nom.");
        return;
    }

    // Vérifier l'email
    var add = email.indexOf("@");
    var point = email.lastIndexOf(".");

    if (add < 1 || add != email.lastIndexOf("@")
        || point < add + 2 || point == email.length - 1) {

        alert("Veuillez saisir une adresse e-mail valide.");
        return;
    }

    // Vérifier le message
    if (message.length < 10) {
        alert("Votre message doit contenir au moins 10 caractères.");
        return;
    }

    // Ouvrir la messagerie
    alert("Merci " + nom + " ! Votre messagerie va s'ouvrir.");

    window.location.href = "mailto:ines.triki@email.com?subject="
        + encodeURIComponent(sujet)
        + "&body=" + encodeURIComponent(message);
}
