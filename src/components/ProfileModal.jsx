function ProfileModal({ profile, onClose }) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal"
                onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    ×
                </button>

                <h2>{profile.name}</h2>
                <p className="role-modal">{profile.role}</p>
                <div className="modal-body">
                    <p>Experience: {profile.experience || "Not specified"}</p>
                </div>
            </div>
        </div>
    );
}

export default ProfileModal;
