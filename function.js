

export function add(a,b) {
    return a+b;
}

//**Directly accessing elements by passing them as parameters to use it from script.js */

//function: apppend new element with a value of the input value
export function appendItemEl(shoppingListEl, itemValue) {
     shoppingListEl.innerHTML += `<li> ${itemValue}</li>`
}

//function: clear value
export function clearInput(inputFieldEl) {
    return inputFieldEl.value = ""
}   