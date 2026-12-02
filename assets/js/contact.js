const contactForm = document.querySelector('.contact-form form'); // Select the contact form element
const contactStatus = contactForm.querySelector('.contact-status'); // Select the contact status element within the form

contactForm.addEventListener('submit', event => {
	event.preventDefault(); // Prevent the default form submission behavior

	const fields = new FormData(contactForm); // Create a FormData object from the form fields
	
	// JavaScript email validation
	const email = fields.get('email').trim(); // Get the email field value and trim whitespace
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regular expression for basic email validation

	if (!emailRegex.test(email)) {
		contactStatus.textContent = 'Please enter a valid email address, e.g. name@example.com.';
		return; // stop here so the email draft is not built
	}
	const subject = encodeURIComponent(fields.get('topic')); // Encode the subject field for use in a URL
	const body = encodeURIComponent([ // Create the body of the email by joining the form fields with line breaks
		fields.get('message'),
		'',
		'First_Name: ' + fields.get('first_name'), // 
		'Last_Name: ' + fields.get('last_name'),
		'Email: ' + fields.get('email')
	].join('\r\n'));

	contactStatus.textContent = 'Thanks for reaching out! Send the draft from your email app. When we reply, we will use the address you provided.';
	// window.location.href = contactForm.action + '?subject=' + subject + '&body=' + body; // Uncomment this line to enable the mailto functionality
});
