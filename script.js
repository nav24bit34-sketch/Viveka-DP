// Contact form submission

const form = document.getElementById('contactForm');

const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {

    e.preventDefault(); // prevent page refresh

    const name = document.getElementById('name').value.trim();

    const email = document.getElementById('email').value.trim();

    const message = document.getElementById('message').value.trim();

    if(name && email && message){

        formMessage.textContent = `Thank you, ${name}! Your message has been sent.`;

        formMessage.style.color = 'green';

        form.reset();

    } else {

        formMessage.textContent = 'Please fill out all fields!';

        formMessage.style.color = 'red';

    }

});