# Reflection Questions

### 1. How did `event.preventDefault()` help in handling form submission?

`event.preventDefault()` prevented the browser from submitting the form automatically and refreshing the page. This allowed me to validate all the input fields using JavaScript before completing the registration. It also allowed me to display custom error messages and a success message without leaving the page.

### 2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?

HTML5 validation attributes such as `required`, `type`, `minlength`, and `pattern` provide basic input validation directly through HTML. JavaScript validation allows more control over the validation process, including checking whether passwords match and displaying custom error messages. I used both to make the registration form more reliable and user-friendly.

### 3. Explain how you used `localStorage` to persist and retrieve the username. What are the limitations of `localStorage` for storing sensitive data?

I used `localStorage.setItem()` to save the username after successful registration. I used `localStorage.getItem()` when the page loaded to retrieve the saved username and automatically populate the username field. One limitation of localStorage is that information remains stored in the browser and can be accessed through JavaScript. Therefore, it is not suitable for storing sensitive information such as passwords, credit card details, or other private data.

### 4. Describe a challenge you faced in implementing the real-time validation and how you solved it.

One challenge I faced was making the validation messages and input colors update correctly without displaying errors while the user was typing for the first time. I solved this by using the `blur` event to perform the initial validation and the `input` event to update the validation results when the user corrected the information. I also implemented password confirmation to ensure that both password fields matched.

### 5. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?

I used separate error message elements for each input field to make it easy for users to identify and correct mistakes. I displayed messages after users left a field instead of showing errors immediately while typing. I also used red borders and error messages for incorrect information and green borders with confirmation messages for correct information. This made the form easier to understand and use.