document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('enrollmentForm');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get values from form inputs
      const fullname = document.getElementById('fullname').value;
      const courseSelect = document.getElementById('course');
      const courseName = courseSelect.options[courseSelect.selectedIndex].text;

      // Save student info to localStorage
      localStorage.setItem('studentName', fullname);
      localStorage.setItem('enrolledCourse', courseName);

      // Alert & Redirect to Dashboard
      alert(`Thank you, ${fullname}!\n\nYour enrollment request for "${courseName}" has been submitted successfully.`);
      window.location.href = 'dashboard.html';
    });
  }
});