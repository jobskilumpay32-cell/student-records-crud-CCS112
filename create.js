function resetForm() {
  document.getElementById('student-id').value = '';
  document.getElementById('name').value = '';
  document.getElementById('course').value = '';
  document.getElementById('year').value = '';
  document.getElementById('save-btn').textContent = 'Add Student';
  document.getElementById('cancel-btn').hidden = true;
}

async function addStudent(student) {
  const result = await apiRequest('create.php', 'POST', student);

  if (result.success) {
    resetForm();
    if (typeof renderTable === 'function') {
      renderTable();
    }
  } else {
    alert(result.message || 'Failed to add student');
  }
}

document.getElementById('student-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  const id = document.getElementById('student-id').value.trim();
  const name = document.getElementById('name').value.trim();
  const course = document.getElementById('course').value.trim();
  const year = parseInt(document.getElementById('year').value, 10);

  if (!name || !course || isNaN(year) || year < 1 || year > 5) {
    alert('Please fill in all fields correctly. Year level must be between 1 and 5.');
    return;
  }

  const student = {
    name: name,
    course: course,
    year_level: year
  };

  if (id) {
    if (typeof updateStudent === 'function') {
      await updateStudent(id, student);
    }
  } else {
    await addStudent(student);
  }
});
