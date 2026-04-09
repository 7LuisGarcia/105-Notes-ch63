//$("#triggerEvent") // testing CDN

function myOnClickFunction() {
    alert("Evevt Triggered!");

}    

// Trigger an event
// Selector Action
$("triggerEvent").click(function() {
    alert("Hello class!");  
});

// Activity: Create the funtion for each button
/*
hideButton
showButton
toggleButton
changeTextButton
addCssButton
applyCssButton
*/

$("#hideButton").click(function(){
    $("p").hide();

});

$("#showButton").click(function(){
    $("p").show();

});

$("#toggleButton").click(function(){
    $("p").toggle();

});

$("#changeTextButton").click(function(){
    $("p").text("New Text");

});

$("#addCssButton").click(function(){
    $("p")
        .css("color", "red")
        .css("font-size", "8px")
    ;

});

$("#applyCssClasButton").click(function(){
    $("p").addClass("my-class");

});

