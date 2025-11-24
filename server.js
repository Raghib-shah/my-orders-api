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

  if (!orderId) return res.status(400).json({ error: "orderId required" });

  const order = orders.find(o => o.orderId === orderId);
  if (!order) return res.status(404).json({ error: "Order not found" });

  return res.json(order);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
