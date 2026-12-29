
// Sample demonstration records only
let donors = [
    {
        name: "Demo Donor 1",
        blood: "A+",
        city: "Kurnool"
    },
    {
        name: "Demo Donor 2",
        blood: "B+",
        city: "Hyderabad"
    },
    {
        name: "Demo Donor 3",
        blood: "O+",
        city: "Kurnool"
    },
    {
        name: "Demo Donor 4",
        blood: "AB+",
        city: "Bangalore"
    }
];

// Donor Registration
const donorForm = document.getElementById("donorForm");

donorForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let blood = document.getElementById("blood").value;
    let city = document.getElementById("city").value.trim();

    if (!name || !blood || !city) {
        alert("Please fill all fields!");
        return;
    }

    let donor = {
        name: name,
        blood: blood,
        city: city
    };

    // Temporary demonstration registration
    donors.push(donor);

    document.getElementById("message").textContent =
        "Registration successful! Thank you, " + name + ".";

    donorForm.reset();
});

// Search Donors
function searchDonors() {

    let blood = document.getElementById("searchBlood").value;

    let city = document.getElementById("searchCity")
        .value.trim().toLowerCase();

    let results = document.getElementById("results");

    results.innerHTML = "";

    if (!blood) {
        results.textContent = "Please select a blood group.";
        return;
    }

    let filteredDonors = donors.filter(function(donor) {

        return donor.blood === blood &&
        (!city || donor.city.toLowerCase() === city);

    });

    if (filteredDonors.length === 0) {

        results.textContent = "No demonstration records found.";

    } else {

        filteredDonors.forEach(function(donor) {

            let card = document.createElement("div");

            card.className = "donor-card";

            let name = document.createElement("h3");
            name.textContent = donor.name;

            let group = document.createElement("p");
            group.textContent = "Blood Group: " + donor.blood;

            let location = document.createElement("p");
            location.textContent = "City: " + donor.city;

            card.appendChild(name);
            card.appendChild(group);
            card.appendChild(location);

            results.appendChild(card);

        });
    }
}
