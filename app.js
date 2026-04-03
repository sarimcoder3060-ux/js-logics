//Ramada Logic
var ramadanDate = new Date("19 feb,2026").getTime()

var currentDate = new Date().getTime()
console.log("In Ramadan")

var remainingMillisecs = ramadanDate - currentDate

var remainingSeconds = Math.round(remainingMillisecs / 1000)

var remainingMinutes = Math.round(remainingSeconds / 60)
console.log("Remainig Minutes",remainingMinutes)

var remainingHours = Math.round(remainingMinutes / 60)
console.log("Remainig Hours",remainingHours)

var remainingDays = Math.round(remainingHours / 24)
console.log("Remainig Days",remainingDays)

var remainingWeeks = Math.round(remainingDays / 7)
console.log("Remainig Weeks",remainingWeeks)

var remainingMonths = Math.round(remainingDays / 30)
console.log("Remainig Months",remainingMonths)