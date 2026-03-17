import React, { useState } from "react";

function ProfileCard({ id, name, role, skills, experience, status, pipeline, email, phone, saved, bio, github, linkedin, resume, resumeName, deleteProfile, toggleSave, onEdit, onClick, onResumeUpload, onGenerateBrief, isPrinting, isSelected, onToggleSelect, highlightText }) {
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`;
  const [showContactMenu, setShowContactMenu] = useState(false);

  const handleEmail = (e) => {
    e.stopPropagation();
    const subject = encodeURIComponent(`AVA Talent Discovery: ${role} Opportunity`);
    const body = encodeURIComponent(`Hi ${name},\n\nI saw your profile on our AVA Directory and was impressed by your ${skills?.[0]?.name || 'expertise'}. Let's chat!\n\nBest regards,`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setShowContactMenu(false);
  };

  const handleWhatsApp = (e) => {
    e.stopPropagation();
    const text = encodeURIComponent(`Hi ${name}, I saw your profile on AVA! Are you available to chat about a ${role} role?`);
    window.open(`https://wa.me/${phone?.replace(/\D/g, '')}?text=${text}`, '_blank');
    setShowContactMenu(false);
  };

  return (
    <div className={`profile-card corporate-card ${isPrinting ? 'is-printing' : ''} ${saved ? 'is-saved' : ''} ${isSelected ? 'is-selected' : ''}`} onClick={onClick}>
      <div className="status-badge-container">
        <span className={`status-badge ${status?.toLowerCase().replace(" ", "-") || 'available'}`}>
          {status || 'Available'}
        </span>
        {pipeline && pipeline !== "Unassigned" && (
          <span className="pipeline-badge">{pipeline}</span>
        )}
      </div>

      <div className="card-header">
        <label className="select-checkbox-wrapper" onClick={(e) => e.stopPropagation()}>
          <input type="checkbox" checked={isSelected} onChange={onToggleSelect} />
          <span className="checkbox-custom"></span>
        </label>
        <img src={avatarUrl} alt={name} className="avatar" />
        <button
          className={`star-btn ${saved ? "saved" : "unsaved"}`}
          onClick={(e) => { e.stopPropagation(); toggleSave(id); }}
          aria-label="Bookmark Profile"
        />
      </div>

      <h3>{highlightText(name)}</h3>
      <p className="role">{highlightText(role)}</p>

      {bio && <p className="profile-bio">{bio}</p>}

      <div className="social-links">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="social-link">
            GitHub
          </a>
        )}
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="social-link">
            LinkedIn
          </a>
        )}
        {resume ? (
          <a href={resume} download={resumeName} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="social-link resume-link compact-cv">
            CV
          </a>
        ) : (
          <label className="social-link resume-upload compact-cv" onClick={(e) => e.stopPropagation()}>
            + CV
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              style={{ display: 'none' }}
              onChange={(e) => onResumeUpload(id, e.target.files[0])}
            />
          </label>
        )}
      </div>

      <div className="experience-tag-container">
        <span className="experience-tag">{experience}</span>
      </div>

      <div className="skills-container simple-skills">
        {skills && skills.map((skill, index) => (
          <span key={index} className="skill-chip">
            {typeof skill === 'string' ? skill : `${skill.name} (${skill.years}y)`}
          </span>
        ))}
      </div>

      <div className="card-actions">
        <div className="contact-action-wrapper" onClick={(e) => e.stopPropagation()}>
          <button
            className="contact-btn"
            onClick={() => setShowContactMenu(!showContactMenu)}
          >
            ✉️ Contact
          </button>
          {showContactMenu && (
            <div className="contact-menu">
              {email && <button onClick={handleEmail}>📧 Email</button>}
              {phone && <button onClick={handleWhatsApp}>💬 WhatsApp</button>}
              {!email && !phone && <p>No contact info</p>}
            </div>
          )}
        </div>
        <button
          className="brief-btn"
          onClick={(e) => { e.stopPropagation(); onGenerateBrief(id); }}
        >
          📄 Brief
        </button>
        <button
          className="edit-btn"
          onClick={(e) => { e.stopPropagation(); onEdit(); }}
        >
          ✎ Edit
        </button>
        <button
          className="delete-btn"
          onClick={(e) => { e.stopPropagation(); deleteProfile(id, name); }}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default ProfileCard;
