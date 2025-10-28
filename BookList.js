import React from 'react';
import './BookList.css';

const BookList = ({ books, onEdit, onDelete }) => {
  const getStockStatus = (stock) => {
    if (stock === 0) return 'out-of-stock';
    if (stock < 5) return 'low-stock';
    return 'in-stock';
  };

  const getStockText = (stock) => {
    if (stock === 0) return 'Out of Stock';
    if (stock < 5) return `Low Stock (${stock})`;
    return `In Stock (${stock})`;
  };

  return (
    <div className="book-list">
      <h2>Book Inventory ({books.length} books)</h2>
      {books.length === 0 ? (
        <div className="no-books">
          <p>No books found in inventory.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Genre</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Published Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book._id}>
                  <td className="book-title">{book.title}</td>
                  <td>{book.author}</td>
                  <td>
                    <span className="genre-tag">{book.genre}</span>
                  </td>
                  <td className="price">${book.price?.toFixed(2)}</td>
                  <td>
                    <span className={`stock-status ${getStockStatus(book.stock)}`}>
                      {getStockText(book.stock)}
                    </span>
                  </td>
                  <td>{book.publishedYear || '-'}</td>
                  <td className="actions">
                    <button 
                      className="btn btn-warning"
                      onClick={() => onEdit(book)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => onDelete(book)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BookList;