const ulContainer = document.getElementById('emailContainer')

for (let i = 0; i < 10; i++) {
    axios.get('https://flynn.boolean.careers/exercises/api/random/mail')
    .then(email => {
        const generatedEmail = email.data.response;
        console.log(generatedEmail);
        const emailLi = document.createElement('li');
        emailLi.append(generatedEmail);
        console.log(emailLi);
        ulContainer.append(emailLi)
        
    })
    .catch(error => {
        console.error(error)
    })
}
