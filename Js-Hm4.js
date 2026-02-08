let firstField = prompt("Введіть перший текст");
let secondField = prompt("Введіть другий текст");
if (firstField !== "" && secondField !== "") {
  console.log("Обидва поля заповнені");
} else {
  console.log("Не всі поля заповнені");
}



let firstNumber = Number(prompt("Введіть любе число"))
let secondNumber = Number(prompt("Введіть любе число"))
let summ = firstNumber + secondNumber
if(summ > 10){
    console.log("Сума більша за 10")
}else{
    console.log("Сума менша або дорівнює 10")
}



let text = prompt("Введіть любі слова бажано написати JavaScript")
if(text.includes("JavaScript")){
    console.log("Текст містить слово JavaScript")
}else{
    console.log("Текст не містить слово JavaScript")
}



let number = Number(prompt("Напишіть рандомне число"))
if(number > 10 && number < 20){
    console.log("Число входить в діапазон від 10 до 20")
}else{
    console.log("Число не входить в діапазон від 10 до 20")
}



let name = prompt("Введіть своє І'мя")
let email = prompt("Введіть свій емейл")
let password = prompt("Введіть свій пароль")

let nameValid = name.length >= 3;
let emailValid = email.includes("@");
let passwordValid = password.length >= 6;
if(nameValid && emailValid && passwordValid){
    console.log("Перенаправлення на іншу сторінку")
}else{
    console.log("Помилка: неправильне заповнення")
}