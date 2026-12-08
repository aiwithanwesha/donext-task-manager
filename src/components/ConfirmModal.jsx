
function ConfirmModal({ message, onConfirm, onCancel }) {

  return (
    <div className="modal-overlay">

      <div className="confirm-modal">

        <div className="modal-icon">!</div>

        <h2>Delete Task?</h2>

        <p>{message}</p>

        <div className="modal-actions">

          <button
            className="cancel-btn"
            onClick={onCancel}
            type="button"
          >
            Cancel
          </button>

          <button
            className="confirm-delete-btn"
            onClick={onConfirm}
            type="button"
          >
            Yes, Delete
          </button>

        </div>

      </div>

    </div>
  )
}

export default ConfirmModal
