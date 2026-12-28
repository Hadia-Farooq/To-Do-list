
// CHECK LOGIN SESSION

async function checkLogin() {

    let { data, error } = await client.auth.getSession();

    if (error || !data.session) {

        window.location.href = "login.html";

    }

}

checkLogin();
let logoutBtn = document.querySelector("#logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", async function() {

        let { error } = await client.auth.signOut();

        if (error) {
            alert(error.message);
        } else {
            window.location.href = "login.html";
        }

    });

}// CHECK LOGIN SESSION

async function checkLogin() {

    let { data, error } = await client.auth.getSession();

    if (error || !data.session) {

        window.location.href = "login.html";
        return;

    }

    // Yahan baad mein Todo load karenge

}

checkLogin();


// LOGOUT

let logoutbtn = document.querySelector("#logoutBtn");

if (logoutbtn) {

    logoutbtn.addEventListener("click", async function() {

        let { error } = await client.auth.signOut();

        if (error) {

            alert(error.message);

        } else {

            window.location.href = "login.html";

        }

    });

}
// CHECK LOGIN SESSION

async function checkLogin() {

    let { data, error } = await client.auth.getSession();

    if (error || !data.session) {

        window.location.replace("login.html");
        return false;

    }

    return true;

}


// LOGOUT

async function logoutUser() {

    let { error } = await client.auth.signOut();

    if (error) {

        alert(error.message);

    } else {

        alert("You have been logged out!");

        window.location.replace("login.html");

    }

}


// DASHBOARD START

async function startDashboard() {

    let isLoggedIn = await checkLogin();

    if (!isLoggedIn) {
        return;
    }

    let logoutBtn = document.querySelector("#logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", logoutUser);

    }

    // Yahan tumhara Todo CRUD code chalega.

}

startDashboard();
