var users = [
    {
        "name": "john doe",
        "gender": "male",
        "image": "john.png"
    },
    {
        "name": "jane smith",
        "gender": "female",
        "image": "jane.png"
    }

]
var curid = 0;
function toggleuser() {
    curid = (curid + 1) % users.length;
    var userimage = document.getElementById("userimage");
    var username = document.getElementById("user-name");
    var usergender = document.getElementById("user-gender");

    userimage.src = users[curid].image;
    username.innerHTML = users[curid].name;
    usergender.innerHTML = users[curid].gender;
}
function randomuser() {
    fetch('https://randomuser.me/api/')
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            var userimage = document.getElementById("userimage");
            var username = document.getElementById("user-name");
            var usergender = document.getElementById("user-gender");
            userimage.src = data.results[0].picture.large;
            username.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            usergender.innerHTML = data.results[0].gender;
        })
        .catch(function(err) {
            console.error('Error fetching random user:', err);
        });
}