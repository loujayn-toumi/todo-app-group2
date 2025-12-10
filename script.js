console.log("To-Do App Initialisee");

console.log("To-Do App Initialisee");
function ajouterTache() {
    const input = document.getElementById('taskinput');
    const texte=input.value.trim();
    if (texte !== "") {
        const li=document.createElement('li');
        li.textContent=texte;
        document.getElementById('tasklist').appendChild(li);
        input.value="";
    }
}

//Ajoute d'un ecouteur d'evenement sur lr button
const buttonAjout = document.getElementById('addTaskBtn');
buttonAjout.addEventListener('click', ajouterTache);

function activerSuppressionTache() {
    const listeTaches = document.getElementById('tasklist');
    listeTaches.addEventListener('click', function(event) {
        if (event.target && event.target.nodeName === "LI") {
            listeTaches.removeChild(event.target);
        }
    });
}