   <!-- Nhận data từ form -->
    <!-- Nhận data từ form / Chuẩn hóa dữ liệu email -->

function checkEmail(email) {
let emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+(\.[A-Za-z]+){1,}$/;
if (!emailPattern.test(email)) {
alert("Email is invalid");
}
}

let emailInput = document.getElementById("email");

emailInput.onblur = function() {
checkEmail(emailInput.value);
};


 <!-- Nhận data từ form / ghi nhận dữ liệu-->

 
  const scriptURL = 'https://script.google.com/macros/s/AKfycbwZtA6b0-GjHS6QSQoAULaePPC0V9XYmtnDBTCbDmId0IVXC9a8A2vPCqUIEw7j5Y-j/exec';

  const submitBtn = document.querySelector('.form__submit');

  submitBtn.addEventListener('click', function (e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    if (!firstName || !lastName || !email || !message) {
      alert('Fill out enough information please.');
      return;
    }

    const formData = new FormData();
    formData.append('first_name', firstName);
    formData.append('last_name', lastName);
    formData.append('email', email);
    formData.append('subject', subject);
    formData.append('message', message);

    fetch(scriptURL, {
      method: 'POST',
      body: formData
    })
      .then(function () {
        alert('Success!');
        document.getElementById('firstName').value = '';
        document.getElementById('lastName').value = '';
        document.getElementById('email').value = '';
        document.getElementById('subject').value = '';
        document.getElementById('message').value = '';
      })
      .catch(function () {
        alert('Error, try again please.');
      });
  });
