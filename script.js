async function payNow() {

  const amount = document.getElementById("amount").value;

  if (!amount || amount <= 0) {
    document.getElementById("msg").innerText = "Enter valid amount";
    return;
  }

  const res = await fetch("/.netlify/functions/create-payment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount })
  });

  const data = await res.json();

  if (data.payment_url) {
    window.location.href = data.payment_url;
  } else {
    document.getElementById("msg").innerText = "Payment creation failed";
  }
}
