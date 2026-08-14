# Diff. of values, keys, entries
```js
const loginCredentials = {
    "rafidhoda": "BestPassword123",
    "shahrukhkhan": "InBigCitiesSmallThingsHappen",
    "jackblack": "ThisIsNotTheGreatestPasswordInTheWorld"
}

console.log(Object.values(loginCredentials)) // get only the values
console.log(Object.keys(loginCredentials)) // get only the keys
console.log(Object.entries(loginCredentials)) // get both keys and values
```

# snapshots
```js
// Firebase function that triggers automatically whenever database data changes
onValue(shoppingListInDB, function(snapshot) {

    //snapshots:It acts like a photograph of your data, 
    // providing the values, metadata, and helper methods needed to read, check existence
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