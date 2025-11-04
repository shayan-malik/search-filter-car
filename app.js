function searchCar() {

      let input = document.getElementById("myInput");
      let filter = input.value.toLowerCase();

      let rows = document.getElementsByTagName("tr");
  
      for (let i = 1; i < rows.length; i++) {
        let row = rows[i];
        let text = row.innerHTML.toLowerCase();

        if (text.indexOf(filter) > -1) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      }
    }
    
