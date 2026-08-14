//just to know what is export and import
import {add} from "./function.js";
console.log(add(1,2)); //3
//end of export and import



//**firebase config 
//initialize firebase web app
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
//note: all the arguments here is firebase built in
import { getDatabase, ref, push, onValue, remove} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";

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
const shoppingListEl = document.querySelector("#shopping-list");

// Firebase function that triggers automatically whenever database data changes
onValue(shoppingListInDB, function(snapshot) {

    //snapshots:It acts like a photograph of your data check existence
    //if snapshot exists: do the ff...
    if (snapshot.exists()) {

    // Converts the raw Firebase data object into a clean list (array)
     // 'snapshot' is a data object (not a function). It holds a copy of your database data.
    let cart = Object.entries(snapshot.val());
    
    // Displays the shopping list items on the screen
    render(cart)
     
    // Clears the text input field
    clearInput();

    } else {
        shoppingListEl.innerHTML = "<p> No items here...</p>";
    }
})

//push data to the database
addBtnEl.addEventListener('click', function() {
    let inputValue = inputFieldEl.value

    checkInput()

    if(inputValue.trim() !== "") {
        //get the inputValue and push it into the database
       push(shoppingListInDB,inputValue) 

       //clear the input field after adding
       clearInput()
       
    }
});

//render shoppingList
function render(itemsArray) {
     // Clear the <ul> before rendering again to prevent duplicate items
     clearUlEl()

    //append and display the items and elements
    for(let i = 0; i < itemsArray.length; i++) {
        let currentItem = itemsArray[i]

        //get the indexe's of id's and values 
        let currentItemID = currentItem[0];
        let currentItemValue = currentItem[1];

        //render the value
       appendItemEl(currentItem);
    }
}


//function: apppend new element with a value of the input value
function appendItemEl(item) {
    
    //get the keys and values
    let itemID = item[0];
    let itemValue = item[1];

    //create new Element. set a value to that element
    let newEl = document.createElement("li");
    newEl.textContent = itemValue;
    shoppingListEl.append(newEl);

   // eventListener: remove the specific item by getting its associated ID based on newEl 'li'
    newEl.addEventListener('dblclick', function() {
        //path of the database and id to remove specific item based on the id
        let pathDB = ref(database, `shoppingList/${itemID}`);

        //feed it with the path i want to remove
        remove(pathDB);
    }) 
}

//function: clear value
function clearInput() {
    inputFieldEl.value = ""
}

//function: clear ul list before rendering to prevent render duplication
function clearUlEl() {
    shoppingListEl.innerHTML = "";
}

function checkInput() {
    let userInput = inputFieldEl.value;
    if(userInput === "") {
        inputFieldEl.placeholder = 'Please enter your entry...'; 
    }
}