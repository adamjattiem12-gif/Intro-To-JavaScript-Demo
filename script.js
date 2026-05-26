const button = document.querySelector("button");
const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
// 1:Takes the button and waits for a prompt using the AddEventListener
button.addEventListener("click", function () {

// 2: Wait on the prompt to be triggered using click
// 3: When the prompt is triggered, a name will be asked
  const name = prompt("What is your name?");
  const name = prompt("How are you doing today?");

// 4: The heading will change to the text content
heading.textContent = `Hi ${name}`;
button.textContent = "Clicked";
paragraph.textContent = "Todays mood is good";
// Console.log allows us to see the output in the console of the browser
  console.log("The Button Has Been Clicked");
  console.log("Its hot outside");
})