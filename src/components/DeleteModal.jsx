function DeleteModal({ profile, onConfirm, onCancel }) {
    if (!profile) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3 className="modal-title">Delete Profile</h3>
                <p className="modal-text">
                    Are you sure you want to delete <strong>{profile.name}</strong>?
                </p>
                <div className="modal-actions">
                    <button onClick={onConfirm} className="confirm-delete-btn">
                        Delete
                    </button>
                    <button onClick={onCancel} className="cancel-delete-btn">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeleteModal;
