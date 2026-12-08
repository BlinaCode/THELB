const registerForm = document.getElementById(registerForm);

if(registerForm){
    registerForm.addEventListener("submit",function(event){
        event.preventDefault();

        const firstName = document.getElementById("firstName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const designInterest = document.getElementById("designInterest").value;
        const terms = document.getElementById("terms").checked;

        const message = document.getElementById("registerMessage");

        message.className ="auth-message";

        if (
            firstName === "" ||
            lastName === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === "" ||
            designInterest === "" 

        ){
            message.textContent = "Please fill in all fields." ;
            message.classList.add("error");
            return;

        }    
         const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
         if  (!emailPattern.test(email))  {
            message.textContent = "Please enter a valid email address.";
            message.classList.add("error");
            return;
        }
        
        if (password.length < 8);{
         message.textContent = " Password must contain at least 8 characters.";
         message.classList.add("error");
         return;
        }

        if (password !== confirmPassword){
            message.textContent = "Passwords do not match.";
            message.classList.add("error");
            return;

        }

        if (!terms){
            message.textContent = "Please accept the Terms and Conditions.";
            message.classList.add("error");
            return;
            
        }

        message.textContent =
        "Your registration form has been submited successfully!";

        message.classList.add("succes");

        registerForm.reset();


            
        
    });
    
}