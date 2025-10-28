import React from 'react';
import './DeleteConfirmation.css';

const DeleteConfirmation = ({ book, onClose, onConfirm }) => {
  if (!book) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content delete-confirmation">
        <div className="modal-header">
          <h2>Confirm Delete</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="confirmation-body">
          <p>Are you sure you want to delete the following book?</p>
          <div className="book-details">
            <strong>Title:</strong> {book.title}<br />
            <strong>Author:</strong> {book.author}<br />
            <strong>Genre:</strong> {book.genre}<br />
            <strong>Price:</strong> ${book.price?.toFixed(2)}
          </div>
          <p className="warning">This action cannot be undone.</p>
        </div>
        
        <div className="confirmation-actions">
          <button className="btn btn-danger" onClick={onConfirm}>
            Delete Book
          </button>
          <button className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;