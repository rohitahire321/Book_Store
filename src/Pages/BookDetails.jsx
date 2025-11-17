// src/Pages/BookDetails.jsx
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function BookDetails() {
  const { id } = useParams(); // get :id from URL
  const book = useSelector((state) =>
    state.books.find((b) => String(b.id) === String(id))
  ); // match string IDs or adjust for numeric

  if (!book) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-3xl text-red-500 font-bold">❌ Book Not Found</h2>
        <p className="mt-3 text-gray-600">Book ID: {id}</p>
        <Link
          to="/books"
          className="inline-block mt-5 px-4 py-2 text-black bg-[#008080] rounded-lg hover:bg-white" style={{color: "black"}}
        >
          ← Back to Browse Books
        </Link>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-#1E1E1E p-4">
      <div className="bg-white shadow-black-lg rounded-2xl p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-black">{book.title}</h1>
        <p className="text-gray-600 mt-1">
          by <span className="font-medium">{book.author}</span>
        </p>

        <div className="mt-4">
          <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-md">
            {book.category}
          </span>
        </div>

        <p className="mt-4 text-gray-700">{book.description}</p>

        <div className="mt-6 text-yellow-500 font-semibold">
          Rating: ⭐ {book.rating}
        </div>

        <Link
          to="/books"
          className="mt-6 inline-block w-full text-center bg-[#008080] hover:bg-white py-2 rounded-lg" style={{color: "black"}}
        >
          ← Back to Browse
        </Link>
      </div>
    </div>
  );
}
