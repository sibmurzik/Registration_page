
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


    let registerInputs =[];
    let  password_inputs = null;


//console.log ("This is update in branch dev-2");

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
        password_inputs = document.querySelectorAll('.password_input');


        if(password_inputs){
            password_inputs.forEach(function (element) {
                element.addEventListener("click", function (event) {

                    if(event.offsetX > event.target.getBoundingClientRect().width-30){
                        if (event.target.children[0].type==='text') {
                            event.target.children[0].type ='password';
                        }else {
                            event.target.children[0].type ='text';
                        }
                    }
                })
            })
        }





        removableLabel = document.querySelectorAll('.removable-label');
        registerInputs =[fullName, username, email, password, confirmPassword];



        if (fullName && username && email && password && confirmPassword
            && isAgree && registerBtn && loginLink && popup && modalButton && mainTitle && removableLabel && password_inputs) {
            console.log('Страница готова!');
        }


        registerBtn.onclick = registration;

//         // Show login page
         modalButton.addEventListener("click", loginPage);
        loginLink.addEventListener("click", loginPage);
//
//
     });


    const validationInfo = {
        'full-name':
            {
                "errorMsg" : 'Full Name может содержать только буквы и пробел',
                "regEx" : new RegExp("^[a-zA-ZА-Яа-я]+\\s+[a-zA-ZА-Яа-я]+$"),
                "value": ""
            },
        'username': {
            "errorMsg" : 'Должно быть не менее 5 символов. Только буквы, цифры, символ подчеркивания и тире',
            "regEx": new RegExp("^[a-zA-Zа-яА-Я0-9_-]{5,}$"),
            "value": ""
        },
        'email': {
            "errorMsg": 'Заполните правильно E-mail',
            "regEx": new RegExp("^[^\s@]+@[^\s@]+\.[^\s@]+$"),
            "value": ""
        },
        'password': {
            "errorMsg": 'Должно быть минимум 8 символов среди которых хотя бы одна цифра, спецсимвол и заглавная буква',
            "regEx": new RegExp("^(?=.*\\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\\W).{8,}$"),
            "value": ""

        },

        'confirm-password': {
            "errorMsg": 'Пароли должны совпадать',
            "regEx": new RegExp ("^(?=.*\\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\\W).{8,}$"),
            "value": ""
        }


    }






    function falseValidationAction (element) {
        element.style.border ='1px solid red';
        element.labels[0].setAttribute('data-after', validationInfo[element.name].errorMsg);
        //console.log("false", element.name);


    }

    function successValidationAction (element) {
        element.style.border = 'none';
        element.style.borderBottom = '1px solid #c6c6c4';
        element.labels[0].setAttribute('data-after', '');
        validationInfo[element.name].value = element.value;
    }




    function registration() {
        let hasError = false;


        registerInputs.forEach(input => {
            if(validationInfo[input.name].regEx.test(input.value)) {
                successValidationAction(input);
            }else {
                hasError = true;
                falseValidationAction(input);
            }
        })

        console.log(validationInfo)

        if(validationInfo.password.value !== validationInfo["confirm-password"].value) {
            hasError = true;
            falseValidationAction(confirmPassword);
        }


        if (!isAgree.checked) {
            isAgree.labels[0].setAttribute('data-after', 'Подтвердите свое согласие');
          //  alert("Не подтверждено согласие 'Agree to our Terms of Service and Privacy Statement' ");
            hasError = true;
        }else{
            isAgree.labels[0].setAttribute('data-after', '');
        }

        //Saving user data
        if (!hasError) {
            let userData = {
                fullName : validationInfo["full-name"].value,
                username : validationInfo["username"].value,
                email : validationInfo["email"].value,
                password : validationInfo["password"].value,
            }

            let clients=[];
            let clientsString =localStorage.getItem('clients');
            if (clientsString) {
                clients = JSON.parse(clientsString);
            }
            clients.push(userData);
            localStorage.setItem('clients', JSON.stringify(clients));
            console.log(localStorage)

            console.log(`Registration data: Full name - ${userData.fullName} , username - ${userData.username} , email - ${userData.email} , password - ${userData.password}`);
            if (popup) {
                popup.style.display = "flex";
            }

        }



    }


//6
    function loginPage() {

        popup.style.display = "none";
        mainTitle.innerHTML = "Log in to the system";
        fullName.remove();
        email.remove();
        confirmPassword.remove();
        password_inputs[1].remove();
        registerBtn.innerText = "Sign In"
        registerBtn.style.marginTop = "60px";
        loginLink.innerText = "Registration";

        removableLabel.forEach(item => item.style.display = "none");

        registerBtn.onclick = login;
    }

    function login() {
        if (username.value && password.value) {
            if (userNameInput === username.value && passwordInput === password.value) {
                alert(`Добро пожаловать, ${userNameInput}!`)
            } else {
                alert("Неправильные учетные данные пользователя")
            }
        } else {
            alert("Данные не заполнены")
        }
    }

