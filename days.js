let day = prompt("Enter Day Number (1-7):");

    

        if (day == 1) {
            console.log("Monday");
            document.write("<h2> Monday </h2>");
        }
        
        if (day == 2) {
            console.log("Tuesday");
            document.write("<h2>Tuesday </h2>");
        }

        if (day == 3) {
            console.log("Wednesday");
            document.write("<h2> Wednesday </h2>");
        }

        if (day == 4) {
            console.log("Thursday");
            document.write("<h2> Thursday </h2>");
        }

        if (day == 5) {
            console.log("Friday");
            document.write("<h2>Friday </h2>");
        }

        if (day == 6) {
            console.log("Saturday");
            document.write("<h2>Saturday </h2>");
        }

        if (day == 7) {
            console.log("Sunday");
            document.write("<h2> Sunday </h2>");
        }

    
        if (day > 7 || day < 1) {
            console.log("Day does not exist");
            document.write("<p class='error'>Day does not exist! </p>");
        }
