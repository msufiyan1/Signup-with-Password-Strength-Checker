const passInput = document.getElementById('password');
     const passStrength = document.getElementById('strength-text')
    const weakBar = document.getElementById("b1");
    const medBar = document.getElementById("b2");
    const strongBar = document.getElementById("b3");
    const veryStrongBar = document.getElementById("b4");

function passwordStrength() {

     

    passInput.addEventListener("input", () => {
const Password = passInput.value;
       

const hasLowerCase = /[a-z]/.test(Password);
const hasUpperCase = /[A-Z]/.test(Password);
const hasNumbers = /\d/.test(Password);
const hasSpecialChars = /[!@#$%^&*()_+\-={};':"|,.<>?`~]/.test(Password);


let strengthScore = 0;


if (Password.length >=8) strengthScore++;
if (hasUpperCase) strengthScore++;
if (hasNumbers) strengthScore++;
if (hasSpecialChars) strengthScore++;



 if(Password.length < 8) {
passStrength.textContent = "Too Short";
passStrength.style.color = "Red";
updateColor(0)

return;

        }else {

if(strengthScore === 1){
    passStrength.textContent = "Weak";
    passStrength.style.color = "orangered";
    updateColor(1)
    
} else if(strengthScore === 2){
    passStrength.textContent = "Medium";
    passStrength.style.color = "orange";
    updateColor(2)
} else if(strengthScore === 3){
    passStrength.textContent = "Strong";
    passStrength.style.color = "yellowgreen";
   updateColor(3)

} else if(strengthScore === 4){
    passStrength.textContent = "Very Strong";
    passStrength.style.color = "green";
   updateColor(4)

}
    }})}
    

function updateColor(score){

    const barColors = ["#fff3" , "#fff3" , "#fff3" , "#fff3"];

    if(score === 1 ){

        barColors[0] = "orangered"
    } else if(score === 2){

        barColors[0] = "orange"
        barColors[1] = "orange"
    }else if(score === 3){
        barColors[0] = "yellowgreen"
        barColors[1] = "yellowgreen"
        barColors[2] = "yellowgreen"
    } else if(score === 4){
        barColors[0] = "green"
        barColors[1] = "green"
        barColors[2] = "green"
        barColors[3] = "green"
    };

    weakBar.style.backgroundColor = barColors[0] 
    medBar.style.backgroundColor = barColors[1] 
    strongBar.style.backgroundColor = barColors[2] 
    veryStrongBar.style.backgroundColor = barColors[3] 
    
}


passwordStrength();