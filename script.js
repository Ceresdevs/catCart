//just to know what is export and import
import {add} from "./function.js";
console.log(add(1,2)); //3
//end of export and import

import {clearInput} from "./function.js";
import {appendItemEl} from "./function.js";

//**firebase config 
//initialize firebase web app
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
//note: all the arguments here is firebase built in
import { getDatabase, ref, push} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";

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

addBtnEl.addEventListener('click', function() {
    let inputValue = inputFieldEl.value
   
    if(inputValue.trim() !== "") {
        //get the inputValue and push it into the database
       push(shoppingListInDB,inputValue) 

       //added a new element inside of the ul "shoppingListEl"
       appendItemEl(shoppingListEl,inputValue);

       //clear the input field after adding
       clearInput(inputFieldEl)
       
    }
});


