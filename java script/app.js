// 1st chapter         Alart ! 

//  alert("Please login to continue.");

//  2nd // chapter     Variable declaration

// var think = " I am thinking about javaScript";
// alert(think);

//  3rd chapter     Variable declaration for number

// let number =10;
// let number2 = 20;
// let sum = number + number2;
// alert("The sum of " + number + " and " + number2 + " is: " + sum);

// var number =10;
// var number2 =20;
// var sum = number + number2;
// alert ("The sum of " + number + " and " + number2 + "is : " +sum)



//  4th chapter     variable name legal and illegal

// chapter 5         Math Expression 
                //  Familier operator


// var popularnumber = 10;
// var number2 = 20;
// alert("The sum of " + popularnumber + " and " + number2 + " is: " + (popularnumber + number2));


//  chapter   6  Math expressions:  Unfamiliar operators

// Example 1 var  num = 5;
// var Newnum =num++;
// console.log(num);

// Example 2   var num =5 ;
// var newnumber = --num;
// console.log(num)



//  chapter  7       Math expressions:
                //   Eliminating ambiguity

// var totalcost = (50 + 100) + 10* 5;

// console.log (totalcost)



// chapter 8     Concatenating text strings

// var text = ("Thank you for your input message")
// alert(text)

// var message = "Thanks, ";
// var userName = "Muhammad Imran";
//  var banger = "!";
//  alert(message + userName + banger);


// Example 2

// var text = "Hello";
// var name = "Imran";
// var greeting = text + ", " + name + "!";
// alert(greeting);



// chapter 9     prompt

// var userName = prompt("Please enter your name:");
// alert("Hello, " + userName + "! Welcome to our website.");

// Example 2

// var firstname = prompt("Enter your first name:");
// var lastname = prompt("Enter your last name:");
// var fullName = firstname + " " + lastname;
// alert("Welcome, " + fullName + "!");


// chapter 10     if statement

// var age = prompt("Please enter your age:");
// if (age >= 18) {
//     alert("You are eligible to vote.");
// }else{
//     alert("You are not eligible to vote yet.");
// }


// chapter 11     comparison operators

// var number1 = 0 ;
// var number2 = 0 ;  
// number1 = prompt("Enter the first number:");
// number2 = prompt("Enter the second number:");
 
// if (number1 < number2) {
//     console.log("Number 1 is less than Number 2");
// }
// else if (number1 > number2) {
//     console.log("Number 1 is greater than Number 2");
// } else {
//     console.log("Number 1 is equal to Number 2");
// }


// example 2

//  var num1 = 10;
//  var num2 = 20; 
//     if (num1 === num2) {
//         console.log("The numbers are equal.");
//     } else if (num1 !== num2) {
//         console.log("The numbers are not equal.");
//     } else if (num1 < num2) {
//         console.log("Number 1 is less than Number 2");
//     } else if (num1 > num2) {
//         console.log("Number 1 is greater than Number 2");
//     } else {
//         console.log("Invalid comparison");
//     }


// chapter 12     Logical operators

// var obtainedMarks = prompt("Enter your obtained marks:");
// var totalMarks = 1100;
// var percentage = (obtainedMarks / totalMarks) * 100;
// if (percentage >= 80) {
//     alert("Grade: A+");
// }
// else if (percentage >= 70) {
//     alert("Grade: A");
// } else if (percentage >= 60) {
//     alert("Grade: B");
// } else if (percentage >= 50) {
//     alert("Grade: C");
// } else if (percentage >= 40) {
//     alert("Grade: D");
// } else {
//     alert("Grade: F");
// }



// chapter 13     Testing sets of conditions


// let time = prompt("Enter the time in hours (0-23):");
// let age = prompt("Enter your age:");
//  let weight = prompt("Enter your weight in pounds:");

// if (weight > 300 && time < 6 && age > 17 && gender === "male") {
//  alert("Come to our tryout!");
//  }
//  else {
//  alert("Come to our cookout!");
//  }


// chapter 14     if statement nested

// var age = prompt("Please enter your age:");
// if (age >= 18) {
//     alert("You are eligible to vote.");
//     if (age >= 21) {
//         alert("You can also drink alcohol.");
//     } else {
//         alert("You cannot drink alcohol yet.");
//     }
// }
// else {
//     alert("You are not eligible to vote yet.");
//     alert("You cannot drink alcohol yet.");
// }


// chapter 15    Arrays

//  let fruits = ["Apple", "Banana", "Cherry"];

//  console.log(fruits)


// example 2

//  let numbers = [1, 2, 3, 4, 5];
//     console.log(numbers);
//     console.log("The first number is: " + numbers[0]);
//     console.log("The second number is: " + numbers[1]);
//     console.log("The third number is: " + numbers[2]);
//     console.log("The fourth number is: " + numbers[3]);
//     console.log("The fifth number is: " + numbers[4]);


// chapter 16    adding and removing elements from arrays


// let fruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry", "Fig", "Grape"];
// // Adding an element to the end of the array
// fruits.push("Honeydew");
// console.log("After adding Honeydew: " + fruits);
// // Removing the last element from the array
// fruits.pop();
// console.log("After removing the last element: " + fruits);
// // Adding an element to the beginning of the array
// fruits.unshift("Apricot");
// console.log("After adding Apricot to the beginning: " + fruits);
// // Removing the first element from the array
// fruits.shift();
// console.log("After removing the first element: " + fruits);
// // Reversing the order of the array
// fruits.reverse();   
// console.log("After reversing the array: " + fruits);
// // Sorting the array in alphabetical order
// fruits.sort();
// console.log("After sorting the array: " + fruits);
// // Joining the elements of the array into a string
// let joinedString = fruits.join(", ");
// console.log("Joined string: " + joinedString);
// // Slicing the array to get a subarray
// let slicedArray = fruits.slice(1, 4);
// console.log("Sliced array (from index 1 to 4): " + slicedArray
// );




// chapter 18       for loop


// for (let i = 0; i < 5; i++) {
//     console.log("Iteration number: " + i);
// }


//  chapter 19            for loops:Flags, Booleans, array length,and loopus interruptus


// let numbers = [1, 2, 3, 4, 5];
// let found = false;
// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] === 3) {
//         found = true;
//         console.log("Number 3 found at index: " + i);
//         break; // Exit the loop when the number is found
//     }
// }
// // If the number was not found, print a message
// if (!found) {
//     console.log("Number 3 not found in the array.");
// }


// // chapter 20          for loops  Nested 


// let matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];
// for (let i = 0; i < matrix.length; i++) {
//     for (let j = 0; j < matrix[i].length; j++) {
//         console.log("Element at row " + i + ", column " + j + ": " + matrix[i][j]);
//     }
// }



// chapter 21          changing case



// var citycheck= prompt ("Enter your city")
//  citycheck = citycheck.toLowerCase();
// var cleanestcity =[peshawar, islamabad, lahor, karachi, multan, jehlam]

// for (var i=0; i<=5; i++){
//     if(citycheck === cleanestcity[i]){
//         alert("cleanest city found");
//     }
// }


// var cityToCheck = prompt("Enter your city");
//  cityToCheck = cityToCheck.toLowerCase();
//  var cleanestCities = ["cheyenne", "santa fe", "tucson", "great falls", "honolulu"];
//  for (var i = 0; i <= 4; i++) {
//  if (cityToCheck === cleanestCities[i]) {
//      alert("It's one of the cleanest cities");
//  }
//  }



 // chapter 22              Strings: Measuring length and extracting parts

// var month = prompt("Enter a month");
//   var charsInMonth = month.length;
//   if (charsInMonth > 3) {
//     monthAbbrev = month.slice(0, 2);
//     alert("The first three characters of the month are: " + monthAbbrev);
//   } else {
//     alert("The month is too short to abbreviate.");
//   }

// // Example 2
// var fullName = prompt("Enter your full name:");
// var firstName = fullName.slice(0, fullName.indexOf(" "));
// var lastName = fullName.slice(fullName.indexOf(" ") + 1);
// alert("First Name: " + firstName + "\nLast Name: " + lastName);




// chapter 23          Strings: Finding segments




// var sentence = "The quick brown fox jumps over the lazy dog.";
// var wordToFind = "over";
// var index = sentence.indexOf(wordToFind);
// if (index !== -1) {
//     console.log("The word '" + wordToFind + "' is found at index: " + index);
// }
// else {
//     console.log("The word '" + wordToFind + "' is not found in the sentence.");
// }
// // Example 2
// var text = "Hello, world!";
// var searchTerm = "world";
// var position = text.indexOf(searchTerm);
// if (position !== -1) {
//     console.log("The term '" + searchTerm + "' is found at index: " + position);
// }
// else {
//     console.log("The term '" + searchTerm + "' is not found in the text.");
// }



// chapter 24            Strings:Finding a character at a location


// var firstName =" Muhammad ";
// var lastName = " Imran ";
// var firstName = firstName.slice(0 ,3)
// console.log(firstName)
// var lastName = lastName.slice(0 ,2)
// console.log(lastName)



// chapter  25           Strings:  Replacing characters



// chapter 26           Rounding Numbers






// chapter 35           functions


print([1, 2, 3] * 2)