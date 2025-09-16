const ulContainer = document.getElementById('emailContainer')
const reloader = document.querySelector('button')
const allEmails = document.querySelectorAll('li')


generateEmails(ulContainer, 10)
reloader.addEventListener('click', function () {
    while (ulContainer.hasChildNodes()) {
        ulContainer.removeChild(ulContainer.firstChild);
    };
    generateEmails(ulContainer, 10);
}
)

// funzione per generare email con numero deciso
function generateEmails(listOutput, num) {
    for (let i = 0; i < num; i++) {
        axios.get('https://flynn.boolean.careers/exercises/api/random/mail')
        .then(email => {
            const generatedEmail = email.data.response;
            console.log(generatedEmail);
            const emailLi = document.createElement('li');
            emailLi.append(generatedEmail);
            console.log(emailLi);
            listOutput.append(emailLi)
            
        })
        .catch(error => {
            console.error(error)
        })
    }
}
