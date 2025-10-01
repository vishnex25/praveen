// profile.js
$(document).ready(function() {
    $('#logoutBtn').on('click', function() {
        window.location.href = 'login.html';
    });

    $('#profileForm').on('submit', function(e) {
        e.preventDefault();
        // Get form values
        const profile = {
            name: $('#name').val(),
            email: $('#email').val(),
            age: $('#age').val(),
            dob: $('#dob').val(),
            contact: $('#contact').val()
        };
        // Save to localStorage
        localStorage.setItem('profile', JSON.stringify(profile));
        // Show success alert
        $('#alert').html('<div class="alert alert-success">Profile saved successfully!</div>');
    });

    // Load profile if exists
    const savedProfile = localStorage.getItem('profile');
    if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        $('#name').val(profile.name);
        $('#email').val(profile.email);
        $('#age').val(profile.age);
        $('#dob').val(profile.dob);
        $('#contact').val(profile.contact);
    }
});