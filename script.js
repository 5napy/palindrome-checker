const checkBtn = document.getElementById("check-btn");
const textInput = document.getElementById("text-input");
const result = document.getElementById("result")

const isPalindrome = (word) => {
  const cleaned = word.toLowerCase().replace(/[^a-z0-9]/g, ''); // remove non-alphanumeric
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
}

checkBtn.addEventListener("click", () => {
  const inputValue = textInput.value.trim(); // removes spaces

  if (inputValue === "") {
    alert("Please input a value");
    return;
  } 


  if(isPalindrome(inputValue)){
    result.classList.add("palindrome");
    result.classList.remove("not-palindrome");
    result.textContent = `${inputValue} is a palindrome`;

  } else{
    result.classList.add("not-palindrome");
    result.classList.remove("palindrome");
    result.textContent = `${inputValue} is not a palindrome`;

  }
})

textInput.addEventListener('keydown', (event) => {
  // Check if the key pressed was "Enter"
  if (event.key === 'Enter') {
    // Prevent any default action (like form submission)
    event.preventDefault();
    // Trigger a click on the "Check" button
    checkBtn.click();
  }
});