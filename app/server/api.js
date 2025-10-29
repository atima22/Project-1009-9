
import express from "express";
import cors from "cors";
import admin from "firebase-admin";

import serviceAccount from "./firebase/project-02-78a77-firebase-adminsdk-fbsvc-27980a1d46.json" with { type: "json" };

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore(); 
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// กำหนด Collection 
const product = db.collection("products");

//   ดึงสินค้าทั้งหมด 
app.get("/api/products", async (req, res) => {
  try {
    const snapshot = await product.get();
    const products = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  เพิ่มสินค้าใหม่ 
app.post("/api/products", async (req, res) => {
  try {
    const data = req.body;
    if (!data.name || data.price === undefined || data.stock === undefined) {
      return res.status(400).json({ error: "กรุณากรอกข้อมูลให้ครบ" });
    }

    const docRef = await product.add(data);
    res.status(201).json({ id: docRef.id, ...data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  แก้ไขสินค้า 
app.put("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    await product.doc(id).update(data);
    res.json({ id, ...data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE: ลบสินค้า 
app.delete("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await product.doc(id).delete();
    res.json({ message: "ลบสินค้าเรียบร้อย" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
