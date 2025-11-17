import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className='pt-20'>
      <h1 className='mb-15'>Welcome to Book Haven!</h1>
      <p>Discover a world where every page brings a new adventure. Whether you're looking to explore, learn, or escape—our library has something for every reader.</p>
      <p>Browse, add, and fall in love with books all over again. Happy reading!</p>
      <Link to="/books" style={{color: "teal" , textDecoration: "underline teal"}} className='mt-5'>Go to Browse Books</Link>
    </div>
  )
}

export default Home
