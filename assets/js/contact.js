const contactForm = document.querySelector('.contact-form form'); // Select the contact form element
const contactStatus = contactForm.querySelector('.contact-status'); // Select the contact status element within the form

contactForm.addEventListener('submit', event => {
	event.preventDefault(); // Prevent the default form submission behavior
	
	// JavaScript email validation
	const email = contactForm.querySelector('#email').value.trim(); // Get the email field value and trim whitespace
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regular expression for basic email validation

	if (!emailRegex.test(email)) {
		contactStatus.textContent = 'Please enter a valid email address, e.g. name@example.com.';
		return; // stop here so the email draft is not built
	}

	contactStatus.textContent = 'Thanks for reaching out! Send the draft from your email app. When we reply, we will use the address you provided.';
	// window.location.href = contactForm.action + '?subject=' + subject + '&body=' + body; // Uncomment this line to enable the mailto functionality
});
