// Esempio di codice JavaScript

// Definire le variabili
const titolo = document.querySelector('h1');
const paragrafo = document.querySelector('p');

// Aggiungere un event listener
titolo.addEventListener('click', function() {
    alert('Hai cliccato sul titolo!');
});

// Funzione per manipolare il DOM
function aggiornaContenuto() {
    paragrafo.textContent = 'Il contenuto è stato aggiornato!';
    paragrafo.style.color = 'blue';
}

// Chiamare la funzione dopo 2 secondi
setTimeout(aggiornaContenuto, 2000);