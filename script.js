document.getElementById("issueForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("responseMsg").innerText = 
        "Your issue has been submitted successfully!";
});
