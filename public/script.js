const api = "http://localhost:5000";

// Add User
function addUser() {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (name === "" || email === "") {
        alert("Please enter both name and email!");
        return;
    }

    fetch(api + "/addUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
    })
    .then(() => {
        nameInput.value = "";
        emailInput.value = "";
        getUsers();
    });
}

// Get Users
function getUsers() {
    fetch(api + "/users")
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("userList");
        list.innerHTML = "";

        if (data.length === 0) {
            list.innerHTML = "<li>No users found</li>";
            return;
        }

        data.forEach(user => {
            list.innerHTML += `
                <li>
                    ${user.name} - ${user.email}
                    <button onclick="deleteUser('${user._id}')">Delete</button>
                </li>
            `;
        });
    });
}

// Delete User
function deleteUser(id) {
    fetch(api + "/deleteUser/" + id, {
        method: "DELETE"
    })
    .then(() => getUsers());
}

getUsers();
