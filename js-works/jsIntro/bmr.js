// • Men: BMR = (10 × weight in kg) + (6.25 × height in cm) − (5 × age in years) + 5
// • Women: BMR = (10 × weight in kg) + (6.25 × height in cm) − (5 × age in years) − 161

var weight = 65

var height = 183

var age = 20

var gender = "male"

var bmr = 0

if (gender == "male"){

   bmr = (10* weight) + (6.25 * height) - (5*age) + 5

}

else{
    bmr = (10* weight) + (6.25 * height) - (5*age) - 161

}

console.log(bmr)