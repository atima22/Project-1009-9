import { useEffect, useState } from "react";

type Product = {
  id?: string;
  name: string;
  price: string;
  stock: string;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<Product>({ name: "", price: "", stock: "" });
  const [editingId, setEditingId] = useState<string | null>(null);

  // ดึงข้อมูลทั้งหมด 
  const fetchProducts = async () => {
    const res = await fetch("http://localhost:3001/api/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  //  เพิ่ม / แก้ไขสินค้า 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:3001/api/products/${editingId}`
      : "http://localhost:3001/api/products";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ name: "", price: "", stock: "" });
    setEditingId(null);
    fetchProducts();
  };

  //  ลบสินค้า 
  const handleDelete = async (id: string) => {
    if (confirm("แน่ใจว่าต้องการลบสินค้านี้?")) {
      await fetch(`http://localhost:3001/api/products/${id}`, {
        method: "DELETE",
      });
      fetchProducts();
    }
  };

  // แก้ไข
  const handleEdit = (product: Product) => {
    setForm(product);
    setEditingId(product.id || null);
  };

  return (
    <div className="min-h-screen bg-blue-50 p-8 font-sans">
      <h1 className="text-3xl font-bold text-center text-blue-800 mb-8"> 📦 รายการสินค้า </h1>
      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-md mb-8" >
        <h2 className="text-xl font-semibold text-blue-700 mb-4">
          {editingId ? "✏️ แก้ไขสินค้า" : "➕ เพิ่มสินค้าใหม่"}
        </h2>
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">ชื่อสินค้า</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none" />
        </div>
    <div className="mb-4">
        <label className="block text-gray-700 mb-1">ราคา</label>
     <input
       type="number"
       value={form.price}
       onChange={(e) => setForm({ ...form, price: e.target.value })}
       className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"  />
     </div>
    <div className="mb-4">
     <label className="block text-gray-700 mb-1">จำนวนในสต็อก</label>
    <input
      type="number"
      value={form.stock}
      onChange={(e) => setForm({ ...form, stock: e.target.value })}
      className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none" />
   </div>
      <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors" >
          💾 {editingId ? "บันทึกการแก้ไข" : "เพิ่มสินค้า"}
        </button>
      </form>

      <table className="w-4/5 mx-auto bg-white shadow-md rounded-md overflow-hidden">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3">ชื่อสินค้า</th>
            <th className="p-3">ราคา</th>
            <th className="p-3">จำนวน</th>
            <th className="p-3">ดำเนินการ</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="text-center border-b">
              <td className="p-3">{p.name}</td>
              <td className="p-3">{p.price} บาท</td>
              <td className="p-3">{p.stock}</td>
              <td className="p-3 flex justify-center gap-2">
                <button onClick={() => handleEdit(p)} className="bg-yellow-400 px-2 py-1 rounded-md hover:bg-yellow-500"  > แก้ไข  </button>
                <button  onClick={() => handleDelete(p.id!)} className="bg-red-600 text-white px-2 py-1 rounded-md hover:bg-red-700" > ลบ </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
