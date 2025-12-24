import React, { useState, useEffect } from 'react'
import axios from 'axios'

function Books() {
  const [books, setBooks] = useState([])
  async function getBooks() {
    const allBooks = await axios.get('https://gutendex.com/books')
    console.log(allBooks.data.results);
    setBooks(allBooks.data.results)
  }
  useEffect(()=>{getBooks()}, [])
  return (
    <div>
      {books.map((book)=>{
        return (
          <>
          <h4>Title: {book.title}</h4>
          <p>Authors: {book.authors.map((author) => author.name) || 'Unknown'}</p>
          </>
        )
      })}
    </div>
  )
}

export default Books