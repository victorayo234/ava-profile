import { useEffect, useState } from "react";

function ProfileForm({ addProfile, editProfile, editingProfile, setEditingProfile, pipelines, addPipeline }) {
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [skillInput, setSkillInput] = useState("");
    const [skillYears, setSkillYears] = useState(1);
    const [skillsList, setSkillsList] = useState([]);
    const [experience, setExperience] = useState("Junior");
    const [status, setStatus] = useState("Available");
    const [pipeline, setPipeline] = useState("Unassigned");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [bio, setBio] = useState("");
    const [github, setGithub] = useState("");
    const [linkedin, setLinkedin] = useState("");
    const [resumeData, setResumeData] = useState({ content: null, name: "" });
    const [isAddingNewPipeline, setIsAddingNewPipeline] = useState(false);
    const [newPipelineName, setNewPipelineName] = useState("");

    useEffect(() => {
        if (editingProfile) {
            setName(editingProfile.name || "");
            setRole(editingProfile.role || "");
            setSkillsList(editingProfile.skills || []);
            setExperience(editingProfile.experience || "Junior");
            setStatus(editingProfile.status || "Available");
            setPipeline(editingProfile.pipeline || "Unassigned");
            setEmail(editingProfile.email || "");
            setPhone(editingProfile.phone || "");
            setBio(editingProfile.bio || "");
            setGithub(editingProfile.github || "");
            setLinkedin(editingProfile.linkedin || "");
            setResumeData({ content: editingProfile.resume || null, name: editingProfile.resumeName || "" });
        }
    }, [editingProfile]);

    const addSkillToList = () => {
        if (skillInput.trim()) {
            setSkillsList([...skillsList, {
                name: skillInput.trim(),
                years: skillYears
            }]);
            setSkillInput("");
            setSkillYears(1);
        }
    };

    const removeSkillFromList = (index) => {
        setSkillsList(skillsList.filter((_, i) => i !== index));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const profileData = {
            name,
            role,
            skills: skillsList,
            experience,
            status,
            pipeline,
            email,
            phone,
            bio,
            github,
            linkedin,
            resume: resumeData.content,
            resumeName: resumeData.name
        };

        if (editingProfile) {
            editProfile(editingProfile.id, profileData);
        }
        else {
            addProfile({
                id: Date.now(),
                ...profileData,
                saved: false
            });
        }

        resetForm();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
            setResumeData({ content: evt.target.result, name: file.name });
        };
        reader.readAsDataURL(file);
    };

    const resetForm = () => {
        setName("");
        setRole("");
        setSkillInput("");
        setSkillYears(1);
        setSkillsList([]);
        setExperience("Junior");
        setStatus("Available");
        setPipeline("Unassigned");
        setEmail("");
        setPhone("");
        setBio("");
        setGithub("");
        setLinkedin("");
        setResumeData({ content: null, name: "" });
        setEditingProfile(null);
    };

    return (
        <form onSubmit={handleSubmit} className="profile-form corporate-form">
            <h3>{editingProfile ? "✎ Edit Candidate" : "👤 Add New Candidate"}</h3>

            <div className="form-group">
                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <select value={experience} onChange={(e) => setExperience(e.target.value)}>
                    <option value="Junior">Junior Level</option>
                    <option value="Mid-level">Mid Level</option>
                    <option value="Senior">Senior Level</option>
                </select>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className={`status-select ${status.toLowerCase().replace(" ", "-")}`}>
                    <option value="Available">Available</option>
                    <option value="In Interview">In Interview</option>
                    <option value="Hired">Hired</option>
                    <option value="On Hold">On Hold</option>
                </select>
            </div>

            <div className="form-group">
                <div className="pipeline-field">
                    {!isAddingNewPipeline ? (
                        <div className="pipeline-select-wrapper">
                            <select
                                value={pipeline}
                                onChange={(e) => {
                                    if (e.target.value === "ADD_NEW") {
                                        setIsAddingNewPipeline(true);
                                    } else {
                                        setPipeline(e.target.value);
                                    }
                                }}
                                className="pipeline-select"
                            >
                                {pipelines.map(p => <option key={p} value={p}>{p}</option>)}
                                <option value="ADD_NEW">+ Create New Pipeline...</option>
                            </select>
                        </div>
                    ) : (
                        <div className="new-pipeline-input">
                            <input
                                type="text"
                                placeholder="Pipeline name..."
                                value={newPipelineName}
                                onChange={(e) => setNewPipelineName(e.target.value)}
                                autoFocus
                            />
                            <button
                                type="button"
                                onClick={() => {
                                    if (newPipelineName.trim()) {
                                        addPipeline(newPipelineName.trim());
                                        setPipeline(newPipelineName.trim());
                                        setNewPipelineName("");
                                        setIsAddingNewPipeline(false);
                                    }
                                }}
                                className="confirm-pipeline-btn"
                            >
                                ✓
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsAddingNewPipeline(false)}
                                className="cancel-pipeline-btn"
                            >
                                ✕
                            </button>
                        </div>
                    )}
                </div>
                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="form-group">
                <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
            </div>

            <div className="skill-builder">
                <div className="skill-input-row">
                    <input
                        type="text"
                        placeholder="Expertise (e.g. React)"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                    />
                    <div className="years-input-wrapper">
                        <input
                            type="number"
                            min="1"
                            max="40"
                            value={skillYears}
                            onChange={(e) => setSkillYears(Number(e.target.value))}
                            placeholder="Yrs"
                        />
                        <span>Yrs</span>
                    </div>
                    <button type="button" onClick={addSkillToList} className="add-skill-btn">+</button>
                </div>
                <div className="skills-preview">
                    {skillsList.map((s, i) => (
                        <span key={i} className="skill-preview-tag">
                            {s.name} ({s.years}y)
                            <button type="button" onClick={() => removeSkillFromList(i)}>×</button>
                        </span>
                    ))}
                </div>
            </div>

            <div className="form-group-full">
                <textarea
                    placeholder="Candidate Bio (Max 100 chars)"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    maxLength={100}
                    rows={2}
                />
            </div>

            <div className="form-group">
                <input
                    type="url"
                    placeholder="GitHub URL"
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                />
                <input
                    type="url"
                    placeholder="LinkedIn URL"
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                />
            </div>

            <div className="form-group-full resume-upload-field">
                <label className="resume-label">
                    {resumeData.name ? `📄 ${resumeData.name}` : "📁 Attach Resume"}
                    <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} style={{ display: 'none' }} />
                </label>
            </div>

            <div className="form-actions">
                <button type="submit" className="submit-btn">
                    {editingProfile ? "Save Changes" : "Create Candidate"}
                </button>
                {editingProfile && (
                    <button type="button" onClick={resetForm} className="cancel-form-btn">
                        Cancel
                    </button>
                )}
            </div>
        </form >
    );
};

export default ProfileForm;
