"use strict"

alert("Login Page")

let username = prompt("what's your name?")
let password = prompt("Enter your password")

if (username === "admin" && password === "1234") {
    alert("✅ Login Successful! Welcome admin.")
} else {
    alert("❌ Login Failed. Try again.")
}