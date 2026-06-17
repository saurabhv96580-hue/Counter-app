 let count = 0;
    const display = document.getElementById("count");

    function updateCounter(){
      display.innerText = count;

      if(count > 0){
        display.style.color = "green";
      } else if(count < 0){
        display.style.color = "red";
      } else {
        display.style.color = "#333";
      }
    }

    function increment(){
      count++;
      updateCounter();
    }

    function decrement(){
      count--;
      updateCounter();
    }

    function resetCounter(){
      count = 0;
      updateCounter();
    }