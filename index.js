/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const lengthEl = document.getElementById("length")
const volumeEl = document.getElementById("volume")
const massEl = document.getElementById("mass")
const inputEl = document.getElementById("input")
const buttonEl = document.getElementById('convert-btn')


buttonEl.addEventListener("click",function(){
    if (Number(inputEl.value)<0)
    {
        lengthEl.textContent = `Enter valid number`
        volumeEl.textContent = `Enter valid number`
        massEl.textContent = `Enter valid number`
        inputEl.value = ''
        return
    }else if(inputEl.value===''){
        lengthEl.textContent = `Number not entered`
        volumeEl.textContent = `Number not entered`
        massEl.textContent = `Number not entered`
        inputEl.value = ''
        return
    }
    let value = Number(inputEl.value)
    let metersInFeet = (value*3.281).toFixed(3)
    let feetInmeters = (value/3.281).toFixed(3)
    let litersInGallons = (value*0.264).toFixed(3)
    let gallonsInLiters = (value/0.264).toFixed(3)
    let kilosInPounds = (value*2.204).toFixed(3)
    let poundsInKilos = (value/2.204).toFixed(3)
    lengthEl.textContent = `${value} meters = ${metersInFeet} feet | ${value} feet = ${feetInmeters} meters`
    volumeEl.textContent = `${value} liters = ${litersInGallons} gallons | ${value} gallons = ${gallonsInLiters} liters`
    massEl.textContent = `${value} kilos = ${kilosInPounds} pounds | ${value} pounds = ${poundsInKilos} kilos`
    inputEl.value = ''
})
