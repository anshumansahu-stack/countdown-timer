let endDate;
let startDate;
let x; // INTERVAL VARIABLE
let emailSent = false; 

function startCustomTimer() {
    const endInput = document.getElementById("end-input").value;

    // no input condition
    if (endInput === "") {
        alert("Please select an End date.");
        return;
    }

    // restore structure in case expired
    const timerContainer = document.querySelector(".timer");
    timerContainer.innerHTML = `
        <div class="subtimers">
            <div class="number" id="days">00</div>
            <div class="label">days</div>
        </div>
        <div class="subtimers">
            <div class="number" id="hours">00</div>
            <div class="label">hours</div>
        </div>
        <div class="subtimers">
            <div class="number" id="minutes">00</div>
            <div class="label">minutes</div>
        </div>
        <div class="subtimers">
            <div class="number" id="seconds">00</div>
            <div class="label">seconds</div>
        </div>
    `;

    timerContainer.style.cssText = ""; 
    document.querySelector(".greenLine").style.width = "0%";

    // SET DATES
    startDate = new Date().getTime();
    endDate = new Date(endInput).getTime();
    emailSent = false; 

    //Ensure End Date is in the future
    if (startDate >= endDate) {
        alert("End date must be in the future.");
        return;
    }

    // if start clicked again, clear existing interval
    if(x) clearInterval(x);

    // if this is absent, timer runs one second after start clicked
    updateTimer(); 
    
    // updation function
    x = setInterval(updateTimer, 1000);
}

function updateTimer(){
    const currentDate = new Date().getTime();
    
    // SAFETY CHECK
    if(!startDate) return;

    // Calculate distances
    const distanceCovered = currentDate - startDate;
    const distancePending = endDate - currentDate;

    // Calculate time units (milliseconds)
    let distanceDup = distancePending;
    const days = Math.floor(distanceDup / (1000 * 60 * 60 * 24));
    distanceDup %= (1000 * 60 * 60 * 24);
    const hours = Math.floor(distanceDup / (1000 * 60 * 60));
    distanceDup %= (1000 * 60 * 60);
    const minutes = Math.floor(distanceDup / (1000 * 60));
    distanceDup %= (1000 * 60);
    const seconds = Math.floor(distanceDup / 1000);

    // Update UI if time is valid
    if(distancePending >= 0) {
        document.getElementById("days").innerHTML = formatTime(days);
        document.getElementById("hours").innerHTML = formatTime(hours);
        document.getElementById("minutes").innerHTML = formatTime(minutes);
        document.getElementById("seconds").innerHTML = formatTime(seconds);
    }

    // Progress Bar 
    const totalDistance = endDate - startDate;
    let percentDistance = (distanceCovered / totalDistance) * 100;
    
    if(percentDistance > 100) percentDistance = 100;
    if(percentDistance < 0) percentDistance = 0;
    
    document.querySelector(".greenLine").style.width = percentDistance + "%";
    
    // EXPIRED LOGIC
    if(distancePending < 0){
        clearInterval(x);
        document.querySelector(".timer").innerHTML = "EXPIRED";
        document.querySelector(".timer").style.cssText = `font-size: 4rem; 
            font-weight: bold; 
            color: #ff4d4d; 
            font-family: 'Orbitron', sans-serif;
            text-shadow: 0 0 10px #ff4d4d;`;
        document.querySelector(".greenLine").style.width = "100%";

        if(!emailSent) {
            sendEmailNotification();
            emailSent = true; 
        }
    }
}


//email function snippet
function sendEmailNotification() {
    const templateParams = {
        message: "The Countdown Timer has finished!",
        to_name: "Anshuman", 
    };

    if (typeof emailjs !== 'undefined') {
        emailjs.send('service_s04fwmr', 'template_05ch0q8', templateParams)
            .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            alert("Timer Finished! Email sent successfully.");
            }, function(error) {
            console.log('FAILED...', error);
            });
    }
}

// handling single digit times
function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}