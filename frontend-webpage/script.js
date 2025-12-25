// This file contains JavaScript code to handle dynamic behavior for the webpage.

document.addEventListener("DOMContentLoaded", function() {
    const welcomeText = document.createElement("p");
    welcomeText.textContent = "Hi here, welcome to my page. We will do more.";
    
    const dogImage = document.createElement("img");
    dogImage.src = "path/to/dog-image.jpg"; // Replace with the actual path to the dog image
    dogImage.alt = "A cute dog";
    
    document.body.appendChild(welcomeText);
    document.body.appendChild(dogImage);
});