// =========================(Chapter : 14-16 ;)===================================

// 1. Declare an empty array using JS literal notation to store
// student names in future.

var studentNames = [];
studentNames.push("Ali");
studentNames.push("Ayesha");
  console.log(studentNames);

// 2. Declare an empty array using JS object notation to store
// student names in future.

  var studentNames = {};
  studentNames["student1"] = "Ali";
studentNames["student2"] = "Ayesha";
console.log(studentNames);

// 3. Declare and initialize a strings array.


var studentNames = ["Ali", "Ayesha", "Sara", "Ahmed"];
console.log(studentNames);

// 4. Declare and initialize a numbers array.


var numbers = [10, 25, 30, 45, 60];
console.log(numbers);
  var numbers = [10, 25, 30, 45, 60];
  document.write("Numbers Array: " + numbers);

// 5. Declare and initialize a boolean array.

var flags = [true, false, true, false];
console.log(flags);
  var flags = [true, false, true, false];
  document.write("Boolean Array: " + flags);

  // 6. Declare and initialize a mixed array.

var mixedArray = ["Ayesha", 22, true, "Developer", false, 3.14];
console.log(mixedArray);
  var mixedArray = ["Ayesha", 22, true, "Developer", false, 3.14];
  document.write("Mixed Array: " + mixedArray);

// 7. Declare and Initialize an array and store available
// education qualifications in Pakistan (e.g. SSC, HSC, BCS,
// BS, BCOM, MS, M. Phil., PhD). Show the listed
// qualifications in your browser like:


 var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil.", "PhD"];


  document.write("<h1>Qualification</h1>");


  document.write("<ul>");
  for (var i = 0; i < qualifications.length; i++) {
    document.write("<li>" + qualifications[i] + "</li>");
  }
  document.write("</ul>");

  var studentNames = ["Ayesha", "Ali", "Sara"];
  var studentScores = [420, 380, 460];
  var totalMarks = 500;

// 8. Write a program to store 3 student names in an array.Take
// another array to store score of these three students.
// Assume that total marks are 500 for each student, display
// the scores & percentages of students like:

  document.write("<h1>Students Scores & Percentages</h1>");


  for (var i = 0; i < studentNames.length; i++) {
    var percentage = (studentScores[i] / totalMarks) * 100;
    document.write(
      "<p>Score of " + studentNames[i] + " is " + studentScores[i] +
      ". Percentage: " + percentage.toFixed(2) + "%</p>"
    );
  }

//   9. Initialize an array with color names. Display the array
// elements in your browser.
// a. Ask the user what color he/she wants to add to the
// beginning & add that color to the beginning of the array.
// Display the updated array in your browser.
// b. Ask the user what color he/she wants to add to the end
// & add that color to the end of the array. Display the
// updated array in your browser.
// c. Add two more color to the beginning of the array.
// Display the updated array in your browser.
// d. Delete the first color in the array. Display the updated
// array in your browser.
// e. Delete the last color in the array. Display the updated
// array in your browser.
// f. Ask the user at which index he/she wants to add a color
// & color name. Then add the color to desired
// position/index. . Display the updated array in your
// browser.
// g. Ask the user at which index he/she wants to delete
// color(s) & how many colors he/she wants to delete. Then
// remove the same number of color(s) from user-defined
// position/index. . Display the updated array in your
// browser.



  var colors = ["Red", "Green", "Blue", "Yellow"];
  document.write("<h3>Initial Colors:</h3>");
  document.write(colors.join(", ") + "<br><br>");

  var addStart = prompt("Which color do you want to add to the beginning?");
  colors.unshift(addStart);
  document.write("<b>a. After adding to beginning:</b><br>" + colors.join(", ") + "<br><br>");

  var addEnd = prompt("Which color do you want to add to the end?");
  colors.push(addEnd);
  document.write("<b>b. After adding to end:</b><br>" + colors.join(", ") + "<br><br>");


  colors.unshift("Orange", "Purple");
  document.write("<b>c. After adding two more to beginning:</b><br>" + colors.join(", ") + "<br><br>");


  colors.shift();
  document.write("<b>d. After deleting first color:</b><br>" + colors.join(", ") + "<br><br>");


  colors.pop();
  document.write("<b>e. After deleting last color:</b><br>" + colors.join(", ") + "<br><br>");


  var insertIndex = +prompt("At which index do you want to add a color?");
  var insertColor = prompt("Enter the color name to insert:");
  colors.splice(insertIndex, 0, insertColor);
  document.write("<b>f. After inserting at index " + insertIndex + ":</b><br>" + colors.join(", ") + "<br><br>");

  var deleteIndex = +prompt("At which index do you want to delete color(s)?");
  var deleteCount = +prompt("How many colors do you want to delete?");
  colors.splice(deleteIndex, deleteCount);
  document.write("<b>g. After deleting " + deleteCount + " color(s) from index " + deleteIndex + ":</b><br>" + colors.join(", ") + "<br><br>");


//  10. Write a program to store student scores in an array &
// sort the array in ascending order using Array’s sort
// method.

    var scores = [85, 72, 90, 60, 78];

    document.getElementById("original").innerHTML = "Original Scores: " + scores.join(", ");

    scores.sort(function(a, b) {
      return a - b; 
    });

    document.getElementById("sorted").innerHTML = "Sorted Scores (Ascending): " + scores.join(", ");


//     11. Write a program to initialize an array with city names.
// Copy 3 array elements from cities array to selectedCities
// array

 var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

    var selectedCities = cities.slice(1, 4);

    document.write("<h2>All Cities</h2>");
    document.write("<p>" + cities.join(", ") + "</p>");

    document.write("<h2>Selected Cities</h2>");
    document.write("<p>" + selectedCities.join(", ") + "</p>");


//     12. Write a program to create a single string from the
// below mentioned array:
// var arr = [“This ”, “ is ”, “ my ”, “ cat”];
// (Use array’s join method)

var arr = ["This ", " is ", " my ", " cat"];

    var singleString = arr.join("");

    document.write("<h2>Array Elements:</h2>");
    document.write("<p>" + arr + "</p>");

    document.write("<h2>Single String:</h2>");
    document.write("<p>" + singleString + "</p>");

//     13. Create a new array. Store values one by one in such a way
// that you can access the values in the order in which they
// were stored. (FIFO-First In First Out)

 var queue = [];

    queue.push("Keyboard");
    queue.push("Mouse");
    queue.push("Printer");
    queue.push("Monitor");

    document.write("<h2>Devices in Queue (FIFO)</h2>");
    document.write("<p>Original Queue: " + queue.join(", ") + "</p>");

    document.write("<h3>Output:</h3>");
    document.write("<p>" + queue.shift() + "</p>");
    document.write("<p>" + queue.shift() + "</p>");
    document.write("<p>" + queue.shift() + "</p>");
    document.write("<p>" + queue.shift() + "</p>");

//     14. Create a new array. Store values one by one in such a way
// that you can access the values in reverse order. (Last InFirst Out)


 var stack = [];

    stack.push("Keyboard");
    stack.push("Mouse");
    stack.push("Printer");
    stack.push("Monitor");

    document.write("<h2>Devices in Stack (LIFO)</h2>");
    document.write("<p>Original Stack: " + stack.join(", ") + "</p>");

    document.write("<h3>Output:</h3>");
    document.write("<p>" + stack.pop() + "</p>");
    document.write("<p>" + stack.pop() + "</p>"); 
    document.write("<p>" + stack.pop() + "</p>");
    document.write("<p>" + stack.pop() + "</p>");


//     15. Write a program to store phone manufacturers (Apple,
// Samsung, Motorola, Nokia, Sony & Haier) in an array.
// Display the following dropdown/select menu in your
// browser using document.write() method:


   var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

    document.write("<h2>Select a Phone Manufacturer</h2>");
    document.write("<select>");

    for (var i = 0; i < manufacturers.length; i++) {
      document.write("<option>" + manufacturers[i] + "</option>");
    }
    document.write("</select>")