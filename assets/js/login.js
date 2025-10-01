// login.js
$(document).ready(function() {
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        // Simulate login success
        window.location.href = 'profile.html';
    });
});