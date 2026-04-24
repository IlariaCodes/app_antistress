const TEMPO_INSPIRAZIONE = 4000;
const TEMPO_MANTENI = 4000;
const TEMPO_ESPIRAZIONE = 4000;
const TEMPO_PAUSA = 4000;
const CICLI_TOTALI = 5;

// Suoni per ogni fase
const suonoInspira = new Audio('mixkit-relaxing-bell-chime-3109.wav');
const suonoMantieni = new Audio('mixkit-relaxing-bell-chime-3109.wav');
const suonoEspira = new Audio('mixkit-relaxing-bell-chime-3109.wav');
const suonoPausa = new Audio('mixkit-relaxing-bell-chime-3109.wav');

// PAGINA RESPIRAZIONE
let cicloAttuale = 0;
let cerchio;
let istruzioni;

function inizializzaRespirazione() {
    cerchio = document.getElementById('cerchio');
    istruzioni = document.getElementById('istruzioni');
    cicloAttuale = 0;

    // Imposta stato iniziale
    cerchio.style.width = '100px';
    cerchio.style.height = '100px';
    cerchio.style.transition = 'none';

    // Abilita transizioni dopo un breve delay
    setTimeout(() => {
        cerchio.style.transition = 'width 4s ease-in-out, height 4s ease-in-out';
        eseguiCiclo();
    });
}

function eseguiCiclo() {
    // Controllo se ho finito i cicli
    if (cicloAttuale >= CICLI_TOTALI) {
        mostraFineSessione();
        return;
    }

    cicloAttuale++;

    // Aggiorno il numero del ciclo
    document.getElementById('ciclo-attuale').textContent = cicloAttuale;


    // Fase 1: INSPIRAZIONE
    istruzioni.textContent = 'INSPIRA per 4 secondi...';
    cerchio.style.width = '300px';
    cerchio.style.height = '300px';
    suonoInspira.play();

    // Aspetto il tempo dell'inspirazione e passo alla fase successiva
    setTimeout(faseMantieni, TEMPO_INSPIRAZIONE);
}

function faseMantieni() {
    // Fase 2: MANTIENI
    istruzioni.textContent = 'MANTIENI per 4 secondi...';
    suonoMantieni.play();

    // Aspetto il tempo di mantenimento e passo alla fase successiva
    setTimeout(faseEspirazione, TEMPO_MANTENI);
}

function faseEspirazione() {
    // Fase 3: ESPIRAZIONE
    istruzioni.textContent = 'ESPIRA per 4 secondi...';
    cerchio.style.width = '100px';
    cerchio.style.height = '100px';
    suonoEspira.play();

    // Aspetto il tempo dell'espirazione e passo alla fase successiva
    setTimeout(fasePausa, TEMPO_ESPIRAZIONE);
}

function fasePausa() {
    // Fase 4: PAUSA
    istruzioni.textContent = 'PAUSA per 4 secondi...';
    suonoPausa.play();

    // Aspetto il tempo di pausa e ricomincio un nuovo ciclo
    setTimeout(eseguiCiclo, TEMPO_PAUSA);
}

function mostraFineSessione() {
    const container = document.querySelector('.container-respirazione');
    if (container) {
        // Cambio lo sfondo per farlo tornare come all'inizio (azzurro con nuvolette) una volta finite le respirazioni
        container.style.background = 'linear-gradient(to bottom, #87CEEB, #B0E0E6)';

        container.innerHTML = `
        <div class="container">
          <!-- Sfondo con nuvolette -->
          <div class="sfondo" style="pointer-events: none;">
              <div class="nuvola nuvola-1"></div>
              <div class="nuvola nuvola-2"></div>
              <div class="nuvola nuvola-3"></div>
              <div class="nuvola nuvola-4"></div>
              <div class="nuvola nuvola-5"></div>
              <div class="stellina">✨</div>
              <div class="stellina">✨</div>
              <div class="stellina">✨</div>
              <div class="stellina">✨</div>
              <div class="stellina">✨</div>
          </div>

            <div style="
                background: rgba(255, 255, 255, 0.2);
                border-radius: 15px;
                text-align: center;
                padding: 40px;
            ">
                <h1 style="font-size: 2.5rem; color: white; text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3); margin-bottom: 30px;">Sessione Completata!</h1>
                <p style="color: #1a1a2e; font-size: 1.2rem; line-height: 1.6;">
                    Hai completato 5 cicli di respirazione.<br>
                    🌸 Ora puoi tornare alla tua routine 🌸
                </p>
                <hr style="margin: 30px 0; border: 1px solid #FB5B75;">
                <p style="color: #1a1a2e; font-size: 1.1rem; padding-bottom: 30px;">
                  Senti ancora il bisogno di prendere a calci qualcosa?
                </p>
                <button
                    id="btn-ricomincia"
                    onclick="window.location.href='/index.html'"
                    style="background: linear-gradient(to bottom, #4CAF50, #45a049); color: white;
                    font-size: 1.3rem; font-weight: bold; padding: 20px 40px; border: none;
                    border-radius: 50px; cursor: pointer; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
                    transition: transform 0.2s, box-shadow 0.2s;"
                    onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 7px 20px rgba(0, 0, 0, 0.4)'"
                    onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 5px 15px rgba(0, 0, 0, 0.3)'"
                    onmousedown="this.style.transform='scale(0.98)'">
                    Ricomincia
                </button>
            </div>
        `;
    }
}
// Avvio la respirazione quando la pagina è caricata
document.addEventListener('DOMContentLoaded', inizializzaRespirazione);
