// Get registered donors from browser storage
let donors = JSON.parse(localStorage.getItem("donors")) || [];

// Donor registration
document.getElementById("donorForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let donor = {
        name: document.getElementById("name").value,
        age: Number(document.getElementById("age").value),
        bloodGroup: document.getElementById("bloodGroup").value,
        location: document.getElementById("location").value.trim(),
        phone: document.getElementById("phone").value
    };

    if (donor.age < 18) {
        alert("Please register only if you meet the applicable donor eligibility requirements.");
        return;
    }

    donors.push(donor);

    localStorage.setItem("donors", JSON.stringify(donors));

    document.getElementById("registerMessage").textContent =
        "Registration completed successfully!";

    this.reset();
});

// Find donors
function findDonors() {

    let group = document.getElementById("searchGroup").value;
    let location = document.getElementById("searchLocation").value.trim().toLowerCase();

    let results = donors.filter(function(donor) {
        return donor.bloodGroup === group &&
               donor.location.toLowerCase() === location;
    });

    let output = document.getElementById("donorResults");

    output.innerHTML = "";

    if (results.length === 0) {
        output.textContent = "No matching registered donors found.";
        return;
    }

    results.forEach(function(donor) {
        output.innerHTML += `
            <div class="donor-card">
                <h3>${donor.name}</h3>
                <p>Blood Group: ${donor.bloodGroup}</p>
                <p>Location: ${donor.location}</p>
                <p>Age: ${donor.age}</p>
            </div>
        `;
    });
}

// Emergency blood request
document.getElementById("requestForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let request = {
        patient: document.getElementById("patientName").value,
        bloodGroup: document.getElementById("requestGroup").value,
        hospital: document.getElementById("hospital").value,
        phone: document.getElementById("requestPhone").value
    };

    console.log("Blood request:", request);

    document.getElementById("requestMessage").textContent =
        "Blood request submitted in this demo!";

    this.reset();
});