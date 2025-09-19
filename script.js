const learnMore = document.querySelector('#learnMore')
const hiddenText = document.querySelector('.hiddenText')

learnMore.addEventListener('click', function(event) {
    event.preventDefault();
    hiddenText.innerHTML = 'The information collected by Google reCAPTCHA is subject to the Google <span id="privacy">Privacy Policy</span> and <span id="learnMore">Terms of Service</span>, and is used for providing, maintaining, and improving the reCAPTCHA service and for general security purposes (it is not used for personalised advertising by Google).'
    learnMore.remove();
})