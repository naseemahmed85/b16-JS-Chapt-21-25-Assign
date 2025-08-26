// Q1. Write a program that takes two user inputs for first and last name using prompt and merge them in a new variable titled fullName. Greet the user using his full name.

var firstName = prompt("What is your First Name?")
var lastName = prompt("What is your Last Name?")

var fullName = `${firstName} ${lastName}`

document.writeln(`Hello ${fullName} Welcome. <br>`)
console.log(fullName);

// Q2. Write a program to take a user input about his favorite mobile phone model. Find and display the length of user input in your browser.


var favoriteMobile = prompt("What is your Favorite Mobile Phone Model?")

var length = favoriteMobile.length;

document.writeln(`Your favorite mobile phone model: ${favoriteMobile} <br>`)
document.writeln(`Length of input: ${length} <br>`)
console.log(length);

// Q3. Write a program to find the index of letter “n” in the word “Pakistani” and display the result in your browser .

var word = "Pakistani"

var index = word.indexOf('n');

document.writeln(`Word: ${word} <br>`)
document.writeln(`Index of 'n': ${index} <br>`)

console.log(index);

// Q4. Write a program to find the last index of letter “l” in the word “Hello World” and display the result in your browser.

var letter = "Hello World"

var lastIndexOf = letter.lastIndexOf("l")

document.writeln(`Letter: ${letter} <br>`)
document.writeln(`Last Index of 'l': ${lastIndexOf} <br>`)

console.log(lastIndexOf);

// Q5. Write a program to find the character at 3rd index in the word “Pakistani” and display the result in your browser.

var character = "Pakistani";

var characterIndex = character.charAt(3)

document.writeln(`Character: ${character} <br>`)
document.writeln(`Character at Index 3: ${characterIndex} <br>`)

console.log(characterIndex);

// Q6. Repeat Q1 using string concat() method.

var firstName = prompt('Enter your First name:');

var lastName = prompt('Enter your Last name:');

var fullName = firstName.concat(" ", lastName);

document.writeln(`Hello ${fullName} ! Welcome <br>`)

// Q7. Write a program to replace the “Hyder” to “Islam” in the word “Hyderabad” and display the result in your browser.


var cityName = "Hyderabad"

var newCity = cityName.replace("Hyder", "Islam")

document.writeln(`City Name: ${cityName} <br>`);

document.writeln(`After Replacement 'Hyder' to 'Islam': ${newCity} <br>`)

console.log(newCity);


// Q8. Write a program to replace all occurrences of “and” in the string with “&” and display the result in your browser.


var replace = "Ali and Sami are best friends. They play cricket and football together.";

var replaceAllAnd = replace.replaceAll('and', "&");

document.writeln(`Original Message: ${replace} <br>`);

document.writeln(`After Replacement: ${replaceAllAnd} <br>`);

console.log(replaceAllAnd);

// Q9. Write a program that converts a string “472” to a number 472. Display the values & types in your browser.

var str = "472";

var num = Number ("472")

document.writeln(`value: ${str} value: ${typeof(str)} <br>`);

document.writeln(`value: ${num} value: ${typeof(num)} <br>`);

console.log(num);


// Q10.   Write a program that takes user input. Convert and show the input in capital letters.

var userInput = prompt('Please provide the Input:');

var capitalInput = userInput.toUpperCase()

document.writeln(`User Input: ${userInput} <br>`);

document.writeln(`Upper Case: ${capitalInput} <br>`)

console.log(capitalInput);


// Q11.    Write a program that takes user input. Convert and show the input in title case.


var userInput = prompt('Enter any Text:');

var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

document.writeln(`User Input: ${userInput} <br>`)

document.writeln(`Titke Case: ${titleCase} <br>`)

console.log(titleCase);


// Q12.    Write a program that converts the variable num to string.
// var num = 35.36 ;
// Remove the dot to display “3536” display in your browser.

var num = 35.36;

var str = num.toString()

var result = str.replace(".", "");

document.writeln(`Number: ${num} <br>`);

document.writeln(`String: ${result} <br>`);

console.log(result);


// Q13.    Write a program to take user input and store username in a variable. If the username contains any special symbol among [@ . , !], prompt the user to enter a valid username. For character codes of [@ .

// User se username lena

var username = prompt("Enter your username:");

// Invalid characters ke liye check karna [@ . , !]
for (var i = 0; i < username.length; i++) {
    var charCode = username.charCodeAt(i);

    if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
        alert("Please enter a valid username without special symbols [@ . , !]");
        break;
    }
}

document.write("Username: " + username);

// Q14.    You have an array
// A = [cake”, “apple pie”, “cookie”, “chips”, “patties”]
// Write a program to enable “search by user input” in an array. After searching, prompt the user whether the given item is found in the list or not.
// Note: Perform case insensitive search. Whether the user enters cookie, Cookie, COOKIE or coOkIE, program should inform about its availability. Example:

var arry = ['cake', 'apple pie', 'cookie', 'chips', 'patties']

var userInput = prompt('Search by user input in bakery?');

userInput = userInput.toLowerCase()

if (arry.map(item => item.toLowerCase()).includes(userInput)) {
    document.writeln(`${userInput} is available in bakery.`)
} else {
    document.writeln(`We are sorry. ${userInput} is not available in our bakery. <br>`)
}


// Q15.    Write a program to take password as an input from user. The password must qualify these requirements:
// a. It should contain alphabets and numbers
// b. It should not start with a number
// c. It must at least 6 characters long
// If the password does not meet above requirements, prompt the user to enter a valid password.
// For character codes of a-z, A-Z & 0-9, refer to ASCII table at the end of this document.


var password = prompt("Enter your password:");

function isValidPassword(pass) {
    // Rule c: length at least 6
    if (pass.length < 6) {
        return false;
    }

    // Rule b: should not start with number
    if (!isNaN(pass.charAt(0))) {
        return false;
    }

    // Rule a: should contain both letters and numbers
    var hasLetter = /[a-zA-Z]/.test(pass);
    var hasNumber = /[0-9]/.test(pass);

    return hasLetter && hasNumber;
}

// Jab tak password valid na ho tab tak dobara prompt karega
var password;
do {
    password = prompt("Enter a valid password:\n\nRules:\n1. At least 6 characters long\n2. Must contain letters and numbers\n3. Should not start with a number");
} while (!isValidPassword(password));

// Jab valid ho jaye
document.write("Password is valid ✅: " + password + "<br>");

// Q16.    Write a program to convert the following string to an array using string split method.
// var university = “University of Karachi”;
// Display the elements of array in your browser.


var university = "University of Karachi";

var arr = university.split("");

for (var i = 0; i < arr.length; i++) {
    document.writeln(arr[i] + "<br>")
}


// Q17.    Write a program to display the last character of a user input.

var userInput = prompt('Enter any text:');

var lastChar = userInput.charAt(userInput.length -1);

document.writeln(`User Input: ${userInput} <br>`);

document.writeln(`Last Character: ${lastChar} <br>`);

console.log(lastChar);


// Q18.   You have a string “The quick brown fox jumps over the lazy dog”. Write a program to count number of occurrences of word “the” in given string.

var text = "The quick brown fox jumps over the lazy dog";

var lowerText = text.toLowerCase();

var words = lowerText.split(" ");

var count = 0;

for (let i = 0; i < words.length; i++) {
    
    if (words[i] === "the") {
        count++;
    }
}

document.writeln(`Text: ${text} <br>`);

document.writeln(`There are ${count} accurrence(s) of word 'the'. `)


























