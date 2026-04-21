let test = document.getElementById("btn");

test.addEventListener("click", function() {
    console.log("clicked me");
});

test.addEventListener("mouseover", function() {
    console.log("mouse over the button");
});

test.addEventListener("mouseout", function() {
    console.log("mouse left the button");
});
