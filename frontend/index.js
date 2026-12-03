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