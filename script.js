const ulContainer = document.getElementById('emailContainer');
const reloader = document.querySelector('button');
const allEmails = document.querySelectorAll('li');
const blankLi = document.getElementById('blank');

// generazione di default
generateEmails(ulContainer, 10);

// click bottone
reloader.addEventListener('click', function () {

    // rimozione elementi li correnti
    while (ulContainer.hasChildNodes()) {
        ulContainer.removeChild(ulContainer.firstChild);
    };

    // ricevimento input utente per il numero di email da generare
    const userNum = document.getElementById('emailNumbers');

    // if per evitare casi di utente poco collaborativo
    if (userNum.value <= 0) {
        const emailLi = document.createElement('li');
        emailLi.classList.add('text-warning', 'fw-bold');
        emailLi.innerHTML = 'inserisci un numero valido, maggiore di 0';
        ulContainer.append(emailLi)
    }
    
    // richiamo funzione di generazione con input utente
    generateEmails(ulContainer, userNum.value);
}
)

// funzione per generare email con numero deciso
function generateEmails(listOutput, num) {

    console.clear() // clear della console opzionale

    for (let i = 0; i < num; i++) {
        axios.get('https://flynn.boolean.careers/exercises/api/random/mail')
        .then(email => {

            // fetching della email random
            const generatedEmail = email.data.response;
            console.log(`email numero ${i + 1}: ${generatedEmail}`);

            // creazione dell'elemento li da mettere in ul list html
            const emailLi = document.createElement('li');
            
            // assegnazione email generata all'elemento li creato
            emailLi.append(generatedEmail);
            console.log(emailLi);
            
            // stamp in pagina
            listOutput.append(emailLi)
            
        })
        .catch(error => {
            console.error(error)
        })
    }
}
