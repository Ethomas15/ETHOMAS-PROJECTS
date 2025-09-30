document.addEventListener("DOMContentLoaded", function() {
    const btn = document.querySelector(".input-btn");
    if (btn) {
        btn.addEventListener("click", function(e) {
            e.preventDefault();
            alert("Thank you for joining our newsletter!");
        });
    }
});


let num = 7;

console.log(num);
