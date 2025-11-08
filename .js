 const display = document.getElementById("display");
    let reset = false;

    function appendValue(val) {
      if (display.value === "0" || reset) {
        display.value = val;
        reset = false;
      } else {
        display.value += val;
      }
    }

    function clearDisplay() {
      display.value = "0";
    }

    function calculate() {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Xato!";
        reset = true;
      }
    }