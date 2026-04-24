// Array di citazioni
const QUOTE = [
    ["Respira. È solo una brutta giornata, non una brutta vita.", "Anonimo"],
    ["Quando hai il controllo del tuo respiro, nessuno può portarti via la pace.", "Anonimo"],
    ["Inspira pace, espira stress.", "Anonimo"],
    ["Tutto passa. Anche questo.", "Anonimo"],
    ["Un respiro alla volta.", "Anonimo"],
];

// Pagina iniziale: mostra una citazione casuale
function inizializzaPaginaIniziale() {
    const quoteTesto = document.getElementById('quote-testo');
    const quoteAutore = document.getElementById('quote-autore');
    // Controllo: solo se ho trovato entrambi gli elementi (altrimenti il codice sotto darebbe errore)
    if (quoteTesto && quoteAutore) {
        const quoteCasuale = QUOTE[Math.floor(Math.random() * QUOTE.length)];
        quoteTesto.textContent = `"${quoteCasuale[0]}"`;
        quoteAutore.textContent = `- ${quoteCasuale[1]} -`;
    }
}