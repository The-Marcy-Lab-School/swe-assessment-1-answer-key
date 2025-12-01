# Mod 1 Assessment: Answer Key

## SECTION 1: SHORT RESPONSE

---

### Question 1: Debugging - ReferenceError

**Kind of Error:**
This code throws a `ReferenceError`.

**Why it's thrown:**
The variable `currentStatus` is declared using the keyword `let` inside the `if` and `else` blocks. Variables declared with `let` (and `const`) are block-scoped, therefore the variable `currentStatus` cannot be referenced outside of the `if` and `else` blocks. As a result, a ReferenceError is thrown when we write `console.log(currentStatus)` outside of the blocks.

**Fix:**
Declare `currentStatus` before the conditional using `let`, and then assign values to it inside the blocks:

```javascript
const react = (isReuben) => {
  let currentStatus; // Declare outside the blocks
  if (isReuben) {
    currentStatus = 'Everything is just fine';
  } else {
    currentStatus = 'Time to panic.'
  }
  console.log(currentStatus);
}
```

---

### Question 2: Debugging - Objects and References

**What it logs:**
The code logs `"Michael Jordan"`.

**Why:**
In JavaScript, objects are reference types. This means that any variable that "holds" an object is actually holding a *reference* to that object's location in memory, not the data itself. In this case, `bestPlayer` holds a reference to the location of the object `{ name: "Lebron James" }`.

When we assign `let theGOAT = bestPlayer`, we are NOT copying the object's data into `theGoat`: we're copying the *reference* to the object into `theGoat`. As a result, both variables hold references to the same object. Therefore, mutating that object by writing `bestPlayer.name = "Michael Jordan"` means that `theGoat.name` will also return `"Michael Jordan"`.

---

### Question 3: Debugging - Variable Scope

**What it logs:**
First call logs: `"Paul is the hardest working person in the room."`
Second call logs: `"Laisha is also the hardest working person in the room."`

**Why:**
This demonstrates variable scope. The `const theHustler` declared outside the function has global scope. Inside the `shoutOut` function, a new `const theHustler` is declared, which is scoped to the function block and shadows the global variable. When `shoutOut()` executes, it uses the local `theHustler` ("Paul"). When we `console.log` outside the function, it uses the global `theHustler` ("Laisha").

---

### Question 4: Teaching - Rest Parameters

**Purpose of Rest Parameters:**
Rest parameters allow a function to accept an indefinite number of arguments as an array. This is useful when you don't know ahead of time how many arguments will be passed to your function.

**How to Use Them:**
To turn a parameter into a rest parameter, use the `...` operator before the parameter name (e.g. `...numbers`). All remaining arguments passed to the function are collected into an array.

**Example Implementation:**
```javascript
const sum = (...numbers) => {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
}

sum(1, 2, 10); // 13
sum(5); // 5
sum(100, 200, 800, 1, 1, 1); // 1103
```

In this example, `...numbers` collects all arguments into an array called `numbers`. We can then iterate through this array and add up all the values, regardless of how many were passed in.

---

### Question 5: Teaching - Scope

**Definition:**
Scope refers to where variables are "visible" or can be referenced and the scope of a variable is determined by where it is declared.

**Analogy:**
You can think of scope like resources in a house. The utilities (electricity, gas, and water) can be used in many different rooms in the house. These are globally scoped resources. However, the refrigerator is only accessible when you're in the kitchen. It has a more "local" scope compared to the electricity or the heating.

Variables in JavaScript behave the same way depending on where the variable is declared.

**Code Example:**
```javascript
const globalVar = "I'm accessible everywhere";

const myFunction = () => {
  const localVar = "I only exist inside this function";
  console.log(globalVar); // Works! Can access global scope
  console.log(localVar);  // Works! In the same scope
}

myFunction();
console.log(globalVar); // Works!
console.log(localVar);  // ReferenceError! Can't access function scope from outside
```

**Explanation:**
In this example, `globalVar` is declared in the global scope, so it can be accessed anywhere within the file including inside and outside the function. However, `localVar` is declared inside `myFunction`, so it only exists within that function's scope. Trying to access it from the global scope results in a ReferenceError because it's not "visible" outside the function.

---

### Question 6: Teaching - Modules

**Definition:**
A module is a file containing values that are exported so that they can be imported and used by other parts of a program.

**Benefits:**
One major benefit of using modules in a program is that they encourage separation of concerns. Each module can contain functionality pertaining to one aspect of our program, making our code more organized, easier to reuse functionality, and easier to test.

**Example Usage:**

To export a value in Node, assign that value to `module.exports`:

```js
// add.js
const add = (a, b) => {
  return a + b;
}

module.exports = add;
```

To import that value, call the `require()` function and pass in a path to that file. `require()` will return the `module.exports` value:

```js
const add = require('./add.js');
add(5,3); // returns 8
```

In these examples, the `add` function is exported and then imported into another file where it is used.

---

### Question 7: Design Reasoning - removeLastFrom

After this code runs, `fruits` and `fruitMinusOne` will hold the following values:

```js
['apple', 'banana', 'cherry', 'date'] // fruits
['apple', 'banana', 'cherry'] // fruitsMinusOne
```

Arrays are reference types. This means that the parameter `arr` will hold a reference to the input array's location in memory, not a copy of the array's data. If we were to use `arr.pop()` directly, we would be causing a side effect where the input array `fruits` would be mutated making the function impure. By making a copy of the array, we avoid the side effect of mutating the input array, keeping the function pure.

By keeping the function pure, we can avoid potentially causing bugs elsewhere in the program where that array is being used.

---

### Question 8: Design Reasoning - E-commerce Shopping Cart

**Single Item Data Type:**
I would use an **object** to represent a single item in the cart. Objects allow us to store multiple related properties about each item, such as the product name, price, quantity, and product ID.

**Why:**
An object is ideal because each item has multiple attributes that need to be kept together. For example, we need to know not just what the item is, but also how many of them are in the cart and how much each costs. Objects let us access these properties by name (e.g., `item.quantity`), making our code more readable and maintainable.

**Entire Shopping Cart Data Type:**
I would use an **array** to represent the entire shopping cart. The array would contain multiple item objects.

**Why:**
An array is the best choice because a shopping cart is an ordered collection of items, and we need to be able to iterate through all items (for example, to calculate the total price). Arrays also make it easy to add new items (`.push()`), remove items (`.splice()`), and find specific items (`.find()`).

**Example:**
```javascript
const shoppingCart = [
  {
    id: 101,
    name: "Wireless Headphones",
    price: 79.99,
    quantity: 1
  },
  {
    id: 205,
    name: "USB-C Cable",
    price: 12.99,
    quantity: 3
  },
  {
    id: 310,
    name: "Laptop Stand",
    price: 45.00,
    quantity: 1
  }
];
```
