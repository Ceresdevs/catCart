//just to know what is export and import
import {add} from "./function.js";
console.log(add(1,2)); //3
//end of export and import 

//**firebase config 
//initialize firebase web app
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
//note: all the arguments here is firebase built in
import { getDatabase, ref, push} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";

const appSetting = {
    //database url
    databaseURL: "https://catcart-7749d-default-rtdb.asia-southeast1.firebasedatabase.app/"
}

const app = initializeApp(appSetting);
const database = getDatabase(app);
//creating reference to connect to a db
const cartInDB = ref(database, "cart")

const inputFieldEl = document.querySelector("#input-field");
const addBtnEl = document.querySelector("#add-button");

addBtnEl.addEventListener('click', function() {
    let inputValue = inputFieldEl.value
   
    if(inputValue.trim() !== "") {
       push(cartInDB,inputValue) 

       //clear the input field after adding
       inputFieldEl.value = "";
    }
});


