document.addEventListener('DOMContentLoaded', () => {  
  const modal = document.getElementById("myModal");  
  const btn = document.getElementById("rentNowBtn");  
  const span = document.getElementsByClassName("close")[0];  
  const submitBtn = document.getElementById("submitRental");  

    // When the user clicks the button, open the modal  

/*    btn.addEventListener('click', (modal) => {
      modal.style.display = "block";  
    })
*/
    btn.addEventListener('click', () => { 
      modal.style.display = "block";
  });
    

    // When the user clicks on <span> (x), close the modal  
    span.onclick = () => {  
      modal.style.display = "none";  
    }  

    // When the user clicks anywhere outside of the modal, close it  
    window.onclick = (event) => {  
      if (event.target === modal) {  
        modal.style.display = "none";  
      }  
    }  
/*
    // Handle rental submission  
    submitBtn.onclick = function() {  
      const date = document.getElementById("rentalDate").value;  
      const time = document.getElementById("rentalTime").value;  
      const days = document.getElementById("rentalDays").value;  
      alert(`Rental Details:\nDate: ${date}\nTime: ${time}\nDays: ${days}`);  
      modal.style.display = "none"; // Close the modal after submission  
    } 
    */

        // Handle rental submission
        submitBtn.onclick = () => {
          const date = document.getElementById("rentalDate").value;
          const time = document.getElementById("rentalTime").value;
          const days = document.getElementById("rentalDays").value;
  
          // Calculate return date and time (You'll need a function for this)
          const [returnDate, returnTime] = calculateReturnDate(date, time, days);
  
          // Display the return date and time in the modal
          document.getElementById("returnDateDisplay").textContent = `Return Date: ${returnDate}`;
          document.getElementById("returnTimeDisplay").textContent = `Return Time: ${returnTime}`;
  
          alert(`Rental Details:\nDate: ${date}\nTime: ${time}\nDays: ${days}`);
          modal.style.display = "none"; // Close the modal after submission
      };
  
      function calculateReturnDate(date, time, days) {
          // Here you would put the code to calculate the return date
          // For simplicity, I'm just adding the days to the rental date
          // You'll likely want to use a date library for more robust date handling
  
          const rentalDateObj = new Date(date);
          const returnDateObj = new Date(rentalDateObj.getTime() + (days * 24 * 60 * 60 * 1000));
          const returnDate = returnDateObj.toISOString().slice(0, 10);
          const returnTime = time; // Keep the same return time
  
          return [returnDate, returnTime];
      }
});
