// SUPABASE CONNECTION

const { createClient } = supabase;

let projecturl = "https://liyuocmivgcjqhkxofrh.supabase.co";

let publishkey = "sb_publishable_WkRgl9ZTBzPtu9OpCWhaXg_uW75Qzrv";

const client = createClient(projecturl, publishkey);
// SIGNUP

let signupForm = document.querySelector("#signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", async function(e) {

        e.preventDefault();

        let name = document.querySelector("#name").value.trim();
        let email = document.querySelector("#signupEmail").value.trim();
        let password = document.querySelector("#signupPassword").value;

        if (name === "" || email === "" || password === "") {
            alert("Please fill all fields!");
            return;
        }

        let { data, error } = await client.auth.signUp({

            email: email,
            password: password,

            options: {
                data: {
                    full_name: name
                }
            }

        });

        if (error) {

            alert(error.message);
        } else {

            // Signup ke baad automatic session logout
            await client.auth.signOut();

            alert("Account created successfully! Now please login.");

            window.location.href = "login.html";

        }

    });

}


// LOGIN

let loginForm = document.querySelector("#loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(e) {

        e.preventDefault();

        let email = document.querySelector("#loginEmail").value.trim();
        let password = document.querySelector("#loginPassword").value;

        if (email === "" || password === "") {
            alert("Please enter email and password!");
            return;
        }

        let { data, error } = await client.auth.signInWithPassword({

            email: email,
            password: password

        });

        if (error) {

            alert("Login failed! Please create an account first or check your details.");

        } else {

            alert("Login successful! Welcome to your dashboard.");

            window.location.href = "index.html";

        }

    });

}
