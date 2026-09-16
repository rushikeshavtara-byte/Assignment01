// Step 1 - Convert the following highlighted identifiers to Camel Case notation:

//  let some_month - let someMonth;
//  function the Month() -  function theMonth()
//  let current-month - let currentMonth;
//  let summer_month - let summerMonth;
//  let MyLibrary-function - let myLibraryFunction;


// Step 2 - Give me an example of a numeric literal expression, a string literal expression, a Boolean literal expression, and a null literal expression.

// Numeric literal expression - 4

// String literal expression - 'theory'

// Boolean literal expression - true


// Step 3 - Give me two examples of complex / variable expressions.

// var number = 11 * 9;

// let spicolli = "far out";


// Step 4 - Declare (but do not assign) 9 variables for the following identifiers: First Name, Last Name, Address, City, State, Zip Code, Your Age, Referral Source, May We Contact You. 
//          Use Camel Casing and Hungarian Notation when naming your identifiers.

// let firstName, lastName, strAddress, strCity, strState, intZipCode, intYourAge, referralSource, strMayWeContactYou;

// Step 5 - Take the 3 of the 9 variables that you created above and demonstrate 3 ways for declaring and assigning values to those variables.

// firstName = "Rushikesh";
// intYourAge = 34;
// intZipCode = 20882;

// Step 6 - Create a variable. Add a number and a string and display the coerced result in the browser’s console window.

// let output = console.log("hello " + 6);

// Step 7 - Create two variables. For the first variable, add a Boolean and a string and display the coerced result.
//          For the second variable, add a number and a Boolean and display the coerced result.

// var first = console.log("world" + true);

// var second = console.log(55 + true);

// Step 8 - let someString = 'Who once said, "Only two things are infinite, the universe and human stupidity, and I'm not sure about the former."' console.log(someString)

// It is not correct the following is >>> let someString = 'Who once said, "Only two things are infinite, the universe and human stupidity, and \I\'m not sure about the former."' console.log(someString)

// Step 9 - Create a variable that produces a null value in the console window. Then, create a variable that produces an undefined value in the console window.

// let car; - returns undefined

// let boat = null; - returns null

// Step 10 - Use the unary typeof operator on various literals to return the following types within the console window: string, number, Boolean, object, and undefined.

//  typeof("great"); typeOf(55); typeOf(true); typeOf(console); typeOf(x);

// Step 11 - Within an alert box, use the concatenation operator (+) to display text in the alert box  - Hello Zak Ruvalcaba, welcome to the JavaScript class!

// alert("Hello" + " Rushikesh Parekh" + ", welcome to the JavaScript class!");

// Step 12 - Declare a variable called name and set it equal to your name. Substitute your name in the previous alert string with the variable instead.
// let greeting = "Hello "; fullname= " Rushikesh Parekh"; message = ", welcome to the JavaScript class!"; 
// alert(greeting + fullName + message);

// Step 13 - Declare a variable called course and set it equal to “JavaScript”. Rework your alert string so that it displays the string of text but using the variables as opposed to hard coded text.
// let greeting = "Hello "; language= "JavaScript"; fullname= " Rushikesh Parekh"; message = ", welcome to the ";  theEnding = " class!"; 
// alert(greeting + fullName + message + language + theEnding);

// Step 14 - Rework the above string so that a line break is added right before the word “Welcome”.
// let greeting = "Hello "; language= "JavaScript"; fullname= " Rushikesh Parekh"; message = "\nWelcome to the ";  theEnding = " class!"; 
// alert(greeting + fullName + message + language + theEnding);

// Step 15 - Replace the hardcoded string of your name with a prompt that asks the user for their name. The prompt’s response will now be captured in the name variable.
// let greeting = "Hello "; course = "JavaScript"; fullname= prompt("Please enter your name"); message = "\nWelcome to the ";  theEnding = " class!"; 
// alert(greeting + fullName + message + course + theEnding);

// Step 16 - Replace the hardcoded string of the class you are taking with a prompt that asks the user for the class they are taking. The prompt’s response will now be captured in the course variable.
// let greeting = "Hello "; course = prompt("Please enter the name of the class"); fullname= prompt("Please enter your name"); message = "\nWelcome to the ";  theEnding = " class!"; 
// alert(greeting + fullName + message + course + theEnding);

// Step 17 - Declare a variable called x and assign it a value of 10. Declare a variable called y and assign it a value of 20. Display the sum of those two numbers in the console window.
// let x = 10; y = 20; z = x+y; console.log(z);

// Step 18 - Declare a variable called x and assign it a value of 20. Add and assign 20 to that variable and display the result in the console window. The result should be 40.
// let x = 20; x+=20; console.log(x);

// Step 19 - Declare a variable called x and assign it a value of 20. Multiply and assign 5 to that variable and display the result in the console window. The result should be 100.
// let x = 20; x*=5; console.log(x);

// Step 20 - Declare a variable called x and assign it a value that equals the remainder of 20 divided by 3. Divide and assign 1 to that variable and display the result in the console window.
//           The result should be 2. If you got 6.66 try again.
// let x = 20%3; x/=1; console.log(x);

// Step 21 - Using a set of Comparison and Logical operators, write an application that evaluates to true and displays the result within the console window.
// let x =5; y =6; console.log(x>y || y>x);

// Step 22 - Using a set of Comparison and Logical operators, write an application that evaluates to false and displays the result within the console window. 
//           The application cannot use the same operators used in the previous application.

// let x = -5; y = -6; console.log(x == y && y != x);