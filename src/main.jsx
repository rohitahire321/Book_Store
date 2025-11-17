import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import BookDetails from './Pages/BookDetails.jsx'
import Home from './Pages/Home.jsx'
import AddBook from './Pages/AddBook.jsx'
import NotFound from './Pages/NotFound.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './utils/store.jsx'
import BrowseBooks from './Pages/BrowseBooks.jsx'

let appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true, // loads at "/"
        element: <Home />,
      },
      {
        path: "books",
        element: <BrowseBooks />,
      },
      {
        path: "books/category/:category",
        element: <BrowseBooks />,
      },
      {
        path: "book/:id",  // Single book
        element: <BookDetails />,
      },
      {
        path: "add-book",
        element: <AddBook />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
    <Provider store={store}>
      <RouterProvider router={appRouter} />
    </Provider>
);
