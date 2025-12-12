var runButton = document.getElementById("run_button");
var resetButton = document.getElementById("reset_button");

running = false;

runButton.addEventListener("click", function(e){
    if (e.target.value == "Run"){
        e.target.value = "Stop";
        obj1.velocity = parseFloat(velocity1_input.value);
        obj2.velocity = parseFloat(velocity2_input.value);
        velocity1_input.readOnly = true;
        velocity2_input.readOnly = true;
        running = true;
    } else {
        e.target.value = "Run";
        running = false;
        velocity1_input.readOnly = false;
        velocity2_input.readOnly = false;
    }
});

resetButton.addEventListener("click", function(){
    runButton.value = "Run";
    running = false;
    velocity1_input.readOnly = false;
    velocity2_input.readOnly = false;
    resetSimulation();
});