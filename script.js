document.getElementById('quoteForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const business = document.getElementById('business').value;
    const type = document.getElementById('type').value;
    const description = document.getElementById('description').value;
    
    // For now, just show an alert. In a real application, this would send data to a server.
    alert(`Thank you, ${name}! Your quote request for a ${type} website has been submitted. I'll get back to you at ${email} soon.`);
    
    // Reset the form
    this.reset();
});