exports.handler = async (event) => {

  const { amount } = JSON.parse(event.body);

  const response = await fetch("https://api.mypaybd.com/create-payment", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + process.env.BRAND_API
    },
    body: JSON.stringify({
      amount: amount,
      order_id: "ORD" + Date.now(),
      success_url: "https://your-site.netlify.app/success.html",
      cancel_url: "https://your-site.netlify.app"
    })
  });

  const data = await response.json();

  return {
    statusCode: 200,
    body: JSON.stringify(data)
  };
};
