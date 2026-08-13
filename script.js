//just to know what is export and import
import {add} from "./function.js";
console.log(add(1,2)); //3
//end of export and import



//**firebase config 
//initialize firebase web app
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
//note: all the arguments here is firebase built in
import { getDatabase, ref, push, onValue} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";

const appSetting = {
    //database url
    databaseURL: "https://catcart-7749d-default-rtdb.asia-southeast1.firebasedatabase.app/"
}

//argument appSetting: to connect the project with the database
const app = initializeApp(appSetting);
//get the db
const database = getDatabase(app);
//creating reference to connect to a db called "shoppingList"
const shoppingListInDB = ref(database, "shoppingList")
//**end of firebase config


const inputFieldEl = document.querySelector("#input-field");
const addBtnEl = document.querySelector("#add-button");
const shoppingListEl = document.querySelector("#shopping-list")

//firebase: built-in functions and method to listen the changes from the database
//onvalue: run everytime there's a changes in the database
onValue(shoppingListInDB, function(snapshot) {

    //setting an data(object) in database into array and gets the value
    let cart = Object.values(snapshot.val());
    
    render(cart)
    //clear before run
    clearInput();


})

addBtnEl.addEventListener('click', function() {
    let inputValue = inputFieldEl.value
   
    if(inputValue.trim() !== "") {
        //get the inputValue and push it into the database
       push(shoppingListInDB,inputValue) 

    //    //added a new element inside of the ul "shoppingListEl"
    //    appendItemEl(inputValue);

       //clear the input field after adding
       clearInput()
       
    }
});

//render shoppingList
function render(shoppingCart) {
    
     // Clear the <ul> before rendering again to prevent duplicate items
    shoppingListEl.innerHTML = "";

    for(let i = 0; i < shoppingCart.length; i++) {
        shoppingListEl.innerHTML += `<li> ${shoppingCart[i]}</li>`
    }
}


// //function: apppend new element with a value of the input value
// function appendItemEl(itemValue) {
//      shoppingListEl.innerHTML += `<li> ${itemValue}</li>`
// }

//function: clear value
function clearInput() {
    return inputFieldEl.value = ""
}