let fullName = null;
let username = null;
let email = null;
let password = null;
let confirmPassword = null;
let isAgree = null;
let registerBtn = null;
let loginLink = null;
let popup = null;
let modalButton = null;
let mainTitle = null;
let removableLabel = null;

//User data
let fullNameInput = "";
let userNameInput = "";
let emailInput = "";
let passwordInput = "";


console.log ("This is update in branch dev-2");
console.log ("This is update in branch main of other person");

//1
document.addEventListener('DOMContentLoaded', function () {
    fullName = document.getElementById('full-name');
    username = document.getElementById('username');
    email = document.getElementById('email');
    password = document.getElementById('password');
    confirmPassword = document.getElementById('confirm-password');
    isAgree = document.getElementById('is-agree');
    registerBtn = document.getElementById('register-btn');
    loginLink = document.getElementsByClassName('login-link')[0];
    popup = document.getElementsByClassName('modal')[0]

    modalButton = document.getElementById('modal__button')
    mainTitle = document.getElementsByClassName('main-register__title')[0];

    removableLabel = document.querySelectorAll('.removable-label');



    if (fullName && username && email && password && confirmPassword
        && isAgree && registerBtn && loginLink && popup && modalButton && mainTitle && removableLabel) {
        console.log('Страница готова!');
    }

    //Form's fields validation

    fullName.onkeydown = fullNameValidation;
    username.onkeydown = usernameValidation;
    email.onkeydown = jumpToNextField;
    password.onkeydown = jumpToNextField;
    confirmPassword.onkeydown = jumpToNextField;
    isAgree.onchange = readStatus;

    //5  Sign Up pressing
    registerBtn.onclick = registration;

    // Show login page
    modalButton.addEventListener("click", loginPage);
    loginLink.addEventListener("click", loginPage);


});

//2
function fullNameValidation(event) {
    let regExp = /[?.,<>:;\[\]}{\d]/;
    if (regExp.test(event.key)) {
        alert("Вы не можете использовать цифры и знаки препинания");
        return false;
    }
    if (event.key === 'Enter' && username) {
        username.focus();
        //console.log(this.value);
    }
}

//3
function usernameValidation(event) {
    if (event.key === ',' || event.key === '.') {
        alert("Вы не можете использовать точку или запятую");
        return false;
    }
    if (event.key === 'Enter' && email) {
        email.focus();
        //console.log(this.value);
    }
}

function jumpToNextField(event) {
    if (event.key === 'Enter' && password && confirmPassword && isAgree) {
        console.log(this.id);
        switch (this.id) {
            case 'email':
                password.focus();
                break;
            case  'password':
                confirmPassword.focus();
                break;
            case  'confirm-password':
                isAgree.focus();
                break;
        }
        //console.log(this.value);
    }
}

//4
function readStatus() {
    console.log(this.checked ? "Согласен" : "Не согласен");
}

//
function registration() {
     if (!fullName || fullName.value.length < 2) {
         alert ("Поле 'Full Name' должно быть заполнено' ")
         return;
     }
     if (!username || username.value.length < 5) {
         alert ("Поле 'username' должно быть заполнено или короче 5  символов' ")
         return;
     }
    if (email) {
        let regExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        //console.log(email.value);
        if (!regExp.test(email.value)) {
           alert( "'E-mail' должен быть в правильном формате");
           email.value = "";
           return;
        }
    }
    else {
        alert ("Поле 'email' должно быть заполнено")
        return;
    }

     if (!password || !confirmPassword || password.value.length < 8 || confirmPassword.value.length < 8) {
         alert ("Пароль должен содержать не менее 8 символов");
         return;

     }

     if (password.value !== confirmPassword.value) {
         alert ("Пароли не совпадают")
         return;
     }

     if (!isAgree.checked) {
         alert( "Не подтверждено согласие 'Agree to our Terms of Service and Privacy Statement' " );
         return;
     }

     //Saving user data
     fullNameInput = fullName.value;
     userNameInput = username.value;
     emailInput = email.value;
     passwordInput = password.value;
     console.log(`Registration data: Full name - ${fullNameInput} , username - ${userNameInput} , email - ${emailInput} , password - ${passwordInput}`);
     if (popup) {
         popup.style.display = "flex";
     }

}


//6
function loginPage() {
    popup.style.display = "none";
    mainTitle.innerHTML = "Log in to the system";
    fullName.remove();
    email.remove();
    confirmPassword.remove();
    registerBtn.innerText = "Sign In"
    registerBtn.style.marginTop = "60px";
    loginLink.remove();

    removableLabel.forEach( item => item.style.display = "none");

    registerBtn.onclick = login;
}

function login() {
    if (username.value && password.value) {
        if(userNameInput === username.value && passwordInput === password.value) {
            alert (`Добро пожаловать, ${userNameInput}!`)
        } else
        {
            alert("Неправильные учетные данные пользователя")
        }
    }
    else {
        alert("Данные не заполнены")
    }
}

console.log("message from other user")

console.log("В конце файла js добавьте вывод в консоль любого сообщения и сделайте push этих изменений в удаленную ветку mytask.")