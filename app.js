// Q1 Write a program that takes two numbers and add them in a new variable. Show the result in your browser.
var num1 = 5 ;
var num2 = 6 ;
var sum = num1 + num2 ;
document.write("The sum of " + num1 + " and " + num2 + " is " + sum + "<br><br>");

// Q2 Repeat task1 for subtraction, multiplication, division & modulus.
var sub = num2 - num1 ;
document.write("The subtraction of " + num2 + " and " + num1 + " is " + sub + "<br><br>");

var mul = num1 * num2 ;
document.write("The multiplication of " + num1 + " and " + num2 + " is " + mul + "<br><br>");

var div = num2 / num1 ;
document.write("The division of " + num2 + " and " + num1 + " is " + div + "<br><br>");

// Q3 Do the following using JS Mathematic Expressions
// a. Declare a variable.
var myVar;
// b. Show the value of variable in your browser like “Value after variable declaration is: ??”.
document.write("Value after variable declaration is: " + myVar + "<br><br>");
// c. Initialize the variable with some number.
// d. Show the value of variable in your browser like “Initial value: 5”.
myVar = 5 ;
document.write("Initial value: " + myVar + "<br><br>");
// e. Increment the variable.
myVar++;
// f. Show the value of variable in your browser like “Value after increment is: 6”.
document.write("Value after increment is: " + myVar + "<br><br>");
// g. Add 7 to the variable.
myVar = myVar + 7;
// h. Show the value of variable in your browser like “Value after addition is: 13”.
document.write("Value after addition is: " + myVar + "<br><br>");
// i. Decrement the variable.
myVar-- ;
// j. Show the value of variable in your browser like “Value after decrement is: 12”.
document.write("Value after decrement is: " + myVar + "<br><br>");
// k. Show the remainder after dividing the variable’s value by 3.
var remainder = myVar % 3 ;

// l. Output : “The remainder is : 0”.
document.write("The remainder is : " + remainder + "<br><br>");

// Q4 Cost of one movie ticket is 600 PKR. Write a script to store ticket price in a variable & calculate the cost of buying 5 tickets to a movie. Example output:
var ticketPrice = 600 ;
var numberOfTickets = 5 ;
var totalCost = ticketPrice * numberOfTickets ;
document.write("Total cost to buy " + numberOfTickets + " tickets to a movie is " + totalCost + " PKR<br><br>");

// Q5 Write a script to display multiplication table of any number in your browser. E.g
var totalNumber = 5 ;
document.write("Table of " + totalNumber + "<br>");
totalNumber = 5 * 1;
document.write("5 x 1 = " + totalNumber + "<br>");
totalNumber = 5 * 2;
document.write("5 x 2 = " + totalNumber + "<br>");
totalNumber = 5 * 3;
document.write("5 x 3 = " + totalNumber + "<br>");
totalNumber = 5 * 4;
document.write("5 x 4 = " + totalNumber + "<br>");
totalNumber = 5 * 5;
document.write("5 x 5 = " + totalNumber + "<br>");
totalNumber = 5 * 6;
document.write("5 x 6 = " + totalNumber + "<br>");
totalNumber = 5 * 7;
document.write("5 x 7 = " + totalNumber + "<br>");
totalNumber = 5 * 8;
document.write("5 x 8 = " + totalNumber + "<br>");
totalNumber = 5 * 9;
document.write("5 x 9 = " + totalNumber + "<br>");
totalNumber = 5 * 10;
document.write("5 x 10 = " + totalNumber + "<br><br>"); 

// Q6 The Temperature Converter: It’s hot out! Let’s make a converter based on the steps here.
// a. Store a Celsius temperature into a variable.
var celsiusTemp = 25 ;
// b. Convert it to Fahrenheit & output “NNoC is NNoF”.
var fahrenheitTemp = (celsiusTemp * 9/5) + 32 ;
document.write(celsiusTemp + "°C is " + fahrenheitTemp + "°F<br><br>");
// c. Now store a Fahrenheit temperature into a variable.
var fahrenheitTemp2 = 77 ;
// d. Convert it to Celsius & output “NNoF is NNoC”.
// Conversion Formulae:
// C = (F - 32) × 5/9
// F = (C * 9/5) + 32
var celsiusTemp2 = (fahrenheitTemp2 - 32) * 5/9 ;
document.write(fahrenheitTemp2 + "°F is " + celsiusTemp2 + "°C<br><br>");

// Q7 Write a program to implement checkout process of a shopping cart system for an e-commerce website. Store the following in variables:
// a. Price of item 1
// b. Price of item 2
// c. Ordered quantity of item 1
// d. Ordered Quantity of item 2
// e. Shipping charges
// Compute the total cost & show the receipt in your browser.

document.write("<h1>Shopping Cart</h1><br>");
var priceItem1 = 1000;
var priceItem2 = 2500;
var quantityItem1 = 2;
var quantityItem2 = 1;
var shippingCharges = 200;
var totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;
document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + quantityItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + totalCost + " PKR<br><br>");

// Q8 Store total marks & marks obtained by a student in 2 variables. Compute the percentage & show the result in your browser.

var totalMarks =980;
var obtainMarks = 804;
var percentage = (obtainMarks / totalMarks) * 100 ;
document.write("<h1>Marks Sheet</h1><br>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainMarks + "<br>");
document.write("Percentage: " + percentage + "%<br><br>");


// Q9 Assume we have 10 US dollars & 25 Saudi Riyals. Write a script to convert the total currency to Pakistani Rupees. Perform all calculations in a single expression. (Exchange rates : 1 US Dollar = 104.80 Pakistani Rupee and 1 Saudi Riyal = 28 Pakistani Rupee)

var usDollars = 10 ;
var saudiRiyals = 25 ;
var pakistaniRupess = (usDollars * 104.80) + (saudiRiyals * 28 ) ;
document.write("<h1>Currency in PKR</h1><br>");
document.write("Total Currency in PKR: " + pakistaniRupess + " PKR<br><br>");

// Q10 Write a program to initialize a variable with some number and do arithmetic in following sequence:
// a. Add 5
// b. Multiply by 10
// c. Divide the result by 2
// Perform all calculations in a single expression  
var initialNumber = 10 ;
var result = ((initialNumber + 5) * 10) / 2 ;
document.write("The final result is: " + result + "<br><br>");

// Q11 The Age Calculator: Forgot how old someone is? Calculate it!
// a. Store the current year in a variable.
// b. Store their birth year in a variable.
// c. Calculate their age based on the stored values.
// d. Output them to the screen like so: “They are NN years old”.
var currentYear =2025;
var birthYear = 1995 ;
var age = currentYear - birthYear;
document.write("<h1>Age Calculator</h1><br>");
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("They are " + age + " years old.<br><br>");

// Q12 The Geometrizer: Calculate properties of a circle.
// a. Store a radius into a variable.
// b. Calculate the circumference based on the radius, and output “The circumference is NN”.
// (Hint : Circumference of a circle = 2 π r , π = 3.142)
// c. Calculate the area based on the radius, and output “The area is NN”.
// (Hint : Area of a circle = π r2, π = 3.142)
var radius = 20 ;
var circumference = 2 * 3.142 * radius ;
var area = 3.142 * radius * radius ;
document.write("<h1>The Geometrizer</h1><br>");
document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is " + circumference + "<br>");
document.write("The area is " + area + "<br><br>");

// Q13 The Lifetime Supply Calculator: Ever wonder how much a “lifetime supply” of your favorite snack is? Wonder no more.
// a. Store your favorite snack into a variable
// b. Store your current age into a variable.
// c. Store a maximum age into a variable.
// d. Store an estimated amount per day (as a number).
// e. Calculate how many would you eat total for the rest of your life.

var favouriteSnack = "Mars Chocolate Bars" ;
var currentAge = 30 ;
var maxAge = 65 ;
var amountPerDay = 2 ;
var totalNeeded = (maxAge - currentAge) * 365 * amountPerDay ;
document.write("<h1>The Lifetime Supply Calculator</h1><br>");
document.write("Favourite Snack: " + favouriteSnack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + amountPerDay + "<br>");
document.write("You will need " + totalNeeded + " " + favouriteSnack + " to last you until the ripe old age of " + maxAge + "<br><br>");