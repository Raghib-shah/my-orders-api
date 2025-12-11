const express = require("express");
const app = express();

app.use(express.json());

// Helper function to generate random future date (2-3 days from now)
function getRandomShipmentDate() {
  const now = new Date();
  const randomDays = Math.floor(Math.random() * 2) + 2; // 2 ya 3 days
  now.setDate(now.getDate() + randomDays);

  // Format: YYYY-MM-DD
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Generate 10,000 orders
const orders = [];
for (let i = 1; i <= 10000; i++) {
  orders.push({
    orderId: 30000 + i,
    shipmentDate: getRandomShipmentDate()
  });
}

// API endpoint
app.post("/api/order/trackstatus", (req, res) => {
  const { orderId } = req.body;

  if (!orderId) {
    console.log("Request missing orderId:", req.body);
    return res.status(400).json({ error: "orderId required" });
  }

  const numericOrderId = Number(orderId);

  if (isNaN(numericOrderId)) {
    console.log("Invalid orderId received:", orderId);
    return res.status(400).json({ error: "Invalid orderId" });
  }

  const order = orders.find(o => o.orderId === numericOrderId);

  if (!order) {
    console.log("Order not found for orderId:", numericOrderId);
    return res.status(404).json({ error: "Order not found" });
  }

  console.log("Order found:", order);
  return res.json(order);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
