document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("registerUsername").value;
  const password = document.getElementById("registerPassword").value;
  const role = document.getElementById("registerRole").value;

  if (!role) {
    document.getElementById("msg").innerText = "❌ Please select a role";
    return;
  }

  try {

    const res = await fetch("/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, role })
    });

    const data = await res.json();

    if (data.success) {
      document.getElementById("msg").innerText =
        "✅ Account Created Successfully";
    } else {
      document.getElementById("msg").innerText =
        data.message || "❌ Registration Failed";
    }

  } catch (err) {
    document.getElementById("msg").innerText = "❌ Server Error";
    console.log(err);
  }

});