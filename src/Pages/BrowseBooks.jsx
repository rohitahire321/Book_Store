import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function BrowseBooks() {
  const books = useSelector((state) => state.books);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(""); // Local category state
  const [hovered, setIsHovered] = useState(null)
  const categories = ["All", "Fiction", "Sci-Fi", "Romance", "Science", "Biography", "Business", "Non-Fiction", "Fantasy", "Self-Help","Philosophy", "Classic"];

  const filteredBooks = books.filter((b) =>
    (category ? b.category === category : true) &&
    (b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      {/* Category Buttons */}
      <div className="flex gap-2 my-4">
        {categories.map((cat) => {
            const isActive = category === (cat === "All" ? "" : cat);
            const isHovered = hovered === cat;
            return(
          <button
            key={cat}
            onClick={() => setCategory(cat === "All" ? "" : cat)}
            className={`px-3 py-1 rounded ${
              category === (cat === "All" ? "" : cat)
                ? "bg-teal-600 text-white"
                : "bg-gray-200"
            }`} onMouseEnter={() => {setIsHovered(cat)}} onMouseLeave={() => {setIsHovered(null)}} style={{backgroundColor: isActive ? "teal" : isHovered ? "teal" :  "black"}}
          >
            {cat}
          </button>
        )})}
      </div>

      <h2 className="text-2xl">
        Browse {category ? `Category: ${category}` : "All Books"}
      </h2>

      <input
        placeholder="Search by title or author"
        className="border p-2 my-4 w-full"
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredBooks.map((book) => (
          <li key={book.id}>
            <Link to={`/book/${book.id}`} className="underline" style={{ color: "teal" }}>
              {book.title} by {book.author} ({book.category})
            </Link>
          </li>
        ))}
      </ul>

      {filteredBooks.length === 0 && <p>No books found for this search/category.</p>}
    </>
  );
}
