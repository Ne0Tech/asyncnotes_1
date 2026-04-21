const API_BASE = "https://jsonplaceholder.typicode.com";

// ── TODO 1 ── Warm-Up: fetch with .then()
document.querySelector("#warmup-btn").addEventListener("click", () => {
    fetch(API_BASE + "/users")
        .then(res => res.json())
        .then(data => {
            let cards = "";
            data.forEach(user => {
                cards += `
          <div class="card">
            <div class="name">${user.name}</div>
            <div class="detail">${user.email}</div>
          </div>`;
            });
            document.querySelector("#warmup-grid").innerHTML = cards;
        });
});

// ── TODOs 2–5 ── Async/Await + Try/Catch + Loading State
document.querySelector("#async-btn").addEventListener("click", () => fetchUsers(API_BASE + "/users"));

// ── TODO 5 ── Test bad URL
document.querySelector("#error-test-btn").addEventListener("click", () => fetchUsers(API_BASE + "/BADURL"));

async function fetchUsers(url) {
    const status = document.querySelector("#async-status");
    const grid   = document.querySelector("#async-grid");

    // TODO 4 — Loading state
    status.textContent = "Loading...";
    status.className   = "status loading";
    grid.innerHTML     = "";

    try {
        // TODO 2 — async/await fetch
        const response = await fetch(url);
        const users    = await response.json();

        // Build cards
        let cards = "";
        users.forEach(user => {
            cards += `
        <div class="card">
          <div class="name">${user.name}</div>
          <div class="detail">${user.email}</div>
        </div>`;
        });
        grid.innerHTML = cards;

        // TODO 4 — Success state
        status.textContent = `Loaded ${users.length} users`;
        status.className   = "status success";

    } catch (error) {
        // TODO 3 — Error handling
        status.textContent = "Error: " + error.message;
        status.className   = "status error";
    }
}

// ── TODOs 6–11 ── POST Request
document.querySelector("#post-btn").addEventListener("click", async () => {
    const title  = document.querySelector("#post-title").value;
    const body   = document.querySelector("#post-body").value;
    const postData = { title, body, userId: 1 };

    const status  = document.querySelector("#post-status");
    const display = document.querySelector("#post-response");
    const postBtn = document.querySelector("#post-btn");

    // TODO 11 — Disable button
    postBtn.disabled = true;

    // TODO 7 — Loading state
    status.textContent = "Sending...";
    status.className   = "status loading";

    try {
        const response = await fetch(API_BASE + "/posts", {
            method:  "POST",
            headers: { "Content-Type": "application/json" },
            body:    JSON.stringify(postData)
        });
        const data = await response.json();

        // TODO 8 — Show response
        display.textContent = JSON.stringify(data, null, 2);
        display.classList.add("visible");
        status.textContent = "Post created! ID: " + data.id;
        status.className   = "status success";

        // TODO 10 — Clear form
        document.querySelector("#post-title").value = "";
        document.querySelector("#post-body").value  = "";

    } catch (error) {
        // TODO 9 — Error handling
        status.textContent = "Error: " + error.message;
        status.className   = "status error";
    } finally {
        // TODO 11 — Re-enable button
        postBtn.disabled = false;
    }
});

// TODO 10 — Clear button
document.querySelector("#clear-btn").addEventListener("click", () => {
    document.querySelector("#post-title").value = "";
    document.querySelector("#post-body").value  = "";
    document.querySelector("#post-response").classList.remove("visible");
    document.querySelector("#post-status").textContent = "";
    document.querySelector("#post-status").className   = "status";
});