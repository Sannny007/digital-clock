function updateClock() {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      let seconds = now.getSeconds();
      let ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      hours = String(hours).padStart(2, "0");
      minutes = String(minutes).padStart(2, "0");
      seconds = String(seconds).padStart(2, "0");
      document.querySelector(".time h1").textContent = `${hours} : ${minutes} : ${seconds}`;
      document.querySelector(".time p").textContent = ampm;
      const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
      document.querySelector(".date p").textContent = now.toLocaleDateString("en-US", options);
    }
    setInterval(updateClock, 1000);
    updateClock();