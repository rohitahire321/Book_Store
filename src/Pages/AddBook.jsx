import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../utils/bookSlice";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
  const [form, setForm] = useState({ title: "", author: "", category: "", description: "", rating: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addBook({ ...form, id: Date.now().toString() }));
    navigate("/books");
  };

  return (
    <>
    <h1 className="mb-30">Add Books</h1>
    <div className="border-teal-700 w-100" style={{border: "1px solid white" , backgroundColor: "" , color: ""}}>
      <form onSubmit={handleSubmit} className="space-y-3 flex flex-col border-teal-400">
      <input placeholder="Title" required onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <input placeholder="Author" required onChange={(e) => setForm({ ...form, author: e.target.value })} />
      <input placeholder="Category" required onChange={(e) => setForm({ ...form, category: e.target.value })} />
      <textarea placeholder="Description" required onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <input type="number" step="0.1" required placeholder="Rating" onChange={(e) => setForm({ ...form, rating: e.target.value })} />
      <button className="bg-green-500 text-white p-2" style={{backgroundColor: "teal" , color: "black"}}>Add Book</button>
    </form>
    </div>
    </>
  );
}
