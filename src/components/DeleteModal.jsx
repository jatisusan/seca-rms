const DeleteModal = ({ isOpen, setIsOpen, handleDelete }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-container">
      <div className="modal-content">
        <h2 className="subtitle">Confirm Delete</h2>
        <p className="description">
          Are you sure you want to delete this item?
        </p>
        <button className="danger-btn" onClick={() => handleDelete()}>
          Delete
        </button>
        <button className="secondary-btn" onClick={() => setIsOpen(false)}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default DeleteModal;
