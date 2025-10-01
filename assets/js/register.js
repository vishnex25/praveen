// register.js
$(document).ready(function() {
    $('#registerForm').on('submit', function(e) {
        e.preventDefault();
        // Simulate registration success
        window.location.href = 'login.html';
    });
});