import { useState, useEffect } from "react";
import './App.css';
import ProfileCard from "./components/ProfileCard";
import ProfileForm from "./components/ProfileForm";
import ProfileModal from "./components/ProfileModal";
import AnalyticsCard from "./components/AnalyticsCard";
import KanbanBoard from "./components/KanbanBoard";

function App() {
  // --- States ---
  const [searchTerm, setSearchTerm] = useState("");
  const [displaySearchTerm, setDisplaySearchTerm] = useState("");
  const [isDebouncing, setIsDebouncing] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [editingProfile, setEditingProfile] = useState(null);
  const [theme, setTheme] = useState("light");
  const [sortOption, setSortOption] = useState("name-asc");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [skillFilter, setSkillFilter] = useState("");
  const [toast, setToast] = useState(null);
  const [undoBuffer, setUndoBuffer] = useState(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [printingId, setPrintingId] = useState(null);
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'kanban'
  const [pipelineFilter, setPipelineFilter] = useState("all");
  const [selectedIds, setSelectedIds] = useState([]);
  const [pipelines, setPipelines] = useState(() => {
    const saved = localStorage.getItem("pipelines");
    if (saved) return JSON.parse(saved);
    return ["Unassigned", "Frontend Search Q1", "UI/UX Designers", "Backend Team"];
  });

  // Save pipelines to localStorage
  useEffect(() => {
    localStorage.setItem("pipelines", JSON.stringify(pipelines));
  }, [pipelines]);

  const [profiles, setProfiles] = useState(() => {
    const saved = localStorage.getItem("profiles");
    if (saved) return JSON.parse(saved);
    return [
      { id: 1, name: "Victor", role: "Frontend Developer", location: "Nigeria", experience: "Junior", status: "Available", pipeline: "Frontend Search Q1", email: "victor@example.com", phone: "+2348000000000", skills: [{ name: "React", years: 3 }, { name: "CSS", years: 4 }, { name: "JavaScript", years: 5 }], bio: "Passionate developer building high-end enterprise tools.", github: "https://github.com", linkedin: "https://linkedin.com", saved: false, createdAt: 1710594000000 },
      { id: 2, name: "Jane", role: "UI Designer", location: "UK", experience: "Mid-level", status: "In Interview", pipeline: "UI/UX Designers", email: "jane@example.com", phone: "+447000000000", skills: [{ name: "Figma", years: 2 }, { name: "UX Research", years: 3 }], bio: "Crafting beautiful and functional recruiter dashboards.", github: "https://github.com", linkedin: "https://linkedin.com", saved: false, createdAt: 1710680400000 },
    ];
  });

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem("profiles", JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchTerm(displaySearchTerm);
      setIsDebouncing(false);
    }, 400);
    setIsDebouncing(true);
    return () => clearTimeout(timer);
  }, [displaySearchTerm]);

  // --- Handlers ---
  const showToast = (message, action = null) => {
    setToast({ message, action });
    setTimeout(() => setToast(null), 5000);
  };

  const handleUndo = () => {
    if (undoBuffer) {
      setProfiles(prev => [...prev, undoBuffer]);
      setUndoBuffer(null);
      setToast(null);
      showToast("Restored!");
    }
  };

  const addProfile = (profile) => {
    setProfiles([...profiles, { ...profile, createdAt: Date.now() }]);
    showToast("Profile added successfully!");
  };

  const editProfile = (id, updatedData) => {
    setProfiles(prev => prev.map(p => p.id === id ? { ...p, ...updatedData } : p));
    setEditingProfile(null);
    showToast("Profile updated!");
  };

  const deleteProfile = (id, name) => {
    const profile = profiles.find(p => p.id === id);
    setUndoBuffer(profile);
    setProfiles(prev => prev.filter(p => p.id !== id));
    showToast(`${name} deleted.`, { label: "Undo", onClick: handleUndo });
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.body.classList.toggle("dark-theme", newTheme === "dark");
  };

  const toggleSave = (id) => {
    setProfiles(prev => prev.map(p => p.id === id ? { ...p, saved: !p.saved } : p));
  };

  const updateStatus = (id, newStatus) => {
    setProfiles(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
    showToast(`Status updated to ${newStatus}`);
  };

  const addPipeline = (name) => {
    if (!pipelines.includes(name)) {
      setPipelines(prev => [...prev, name]);
      showToast(`Pipeline "${name}" added.`);
    }
  };

  const deletePipeline = (name) => {
    if (name === "Unassigned") return; // Keep default
    setPipelines(prev => prev.filter(p => p !== name));
    setProfiles(prev => prev.map(p => p.pipeline === name ? { ...p, pipeline: "Unassigned" } : p));
    showToast(`Pipeline "${name}" removed.`);
  };

  const handleResumeUpload = (profileId, file) => {
    const reader = new FileReader();
    reader.onload = (evt) => {
      setProfiles(prev => prev.map(p =>
        p.id === profileId ? { ...p, resume: evt.target.result, resumeName: file.name } : p
      ));
      showToast("Resume attached!");
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateBrief = (id) => {
    setPrintingId(id);
    // Timeout to allow state to propagate before print dialog opens
    setTimeout(() => {
      window.print();
      setPrintingId(null);
    }, 100);
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const bulkDelete = () => {
    if (window.confirm(`Delete ${selectedIds.length} profiles?`)) {
      setProfiles(prev => prev.filter(p => !selectedIds.includes(p.id)));
      setSelectedIds([]);
      showToast(`${selectedIds.length} profiles deleted.`);
    }
  };


  const highlightText = (text) => {
    if (!searchTerm.trim()) return text;
    const parts = text.split(new RegExp(`(${searchTerm})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) =>
          part.toLowerCase() === searchTerm.toLowerCase() ?
            <mark key={i} className="highlight">{part}</mark> :
            part
        )}
      </span>
    );
  };

  // --- Filtering & Sorting ---
  const filteredProfiles = profiles.filter((profile) => {
    const matchesSearch = profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesExperience = experienceFilter === "all" || profile.experience === experienceFilter;
    const matchesSkill = !skillFilter || profile.skills.some(s => (typeof s === 'object' ? s.name : s).toLowerCase() === skillFilter.toLowerCase());
    const matchesPipeline = pipelineFilter === "all" || profile.pipeline === pipelineFilter;
    return matchesSearch && matchesExperience && matchesSkill && matchesPipeline;
  });

  const sortedProfiles = [...filteredProfiles].sort((a, b) => {
    if (a.saved && !b.saved) return -1;
    if (!a.saved && b.saved) return 1;
    if (sortOption === "name-asc") return a.name.localeCompare(b.name);
    if (sortOption === "name-desc") return b.name.localeCompare(a.name);
    if (sortOption === "role-asc") return a.role.localeCompare(b.role);
    if (sortOption === "date-new") return (b.createdAt || 0) - (a.createdAt || 0);
    if (sortOption === "date-old") return (a.createdAt || 0) - (b.createdAt || 0);
    return 0;
  });

  return (
    <div className="app">
      <button onClick={toggleTheme} className="theme-toggle">
        {theme === "light" ? "🌙" : "☀️"}
      </button>

      <header className="app-header">
        <h1>AVA Profile List</h1>
        <p className="subtitle">Official Talent Directory & Management</p>

        <div className="stats-row">
          <div className="stat">
            <span className="stat-value">{profiles.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-value">{profiles.filter(p => p.saved).length}</span>
            <span className="stat-label">Pinned</span>
          </div>
        </div>

        <div className="header-actions">
          <button onClick={() => setShowAnalytics(!showAnalytics)} className="analytics-toggle-btn">
            {showAnalytics ? "📈 Hide Analytics" : "📉 Show Analytics"}
          </button>
        </div>
      </header>

      {showAnalytics && <AnalyticsCard profiles={profiles} />}

      <div className="filter-controls">
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search profiles..."
            value={displaySearchTerm}
            onChange={(e) => setDisplaySearchTerm(e.target.value)}
            className={`search-input ${isDebouncing ? 'debouncing' : ''}`}
          />
          {isDebouncing && <div className="search-spinner"></div>}
        </div>

        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            Grid
          </button>
          <button
            className={`toggle-btn ${viewMode === 'kanban' ? 'active' : ''}`}
            onClick={() => setViewMode('kanban')}
          >
            Kanban View
          </button>
        </div>

        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} className="filter-select">
          <option value="name-asc">A-Z</option>
          <option value="name-desc">Z-A</option>
          <option value="role-asc">Role</option>
          <option value="date-new">Newest First</option>
          <option value="date-old">Oldest First</option>
        </select>

        <select value={experienceFilter} onChange={(e) => setExperienceFilter(e.target.value)} className="filter-select">
          <option value="all">All Levels</option>
          <option value="Junior">Junior</option>
          <option value="Mid-level">Mid</option>
          <option value="Senior">Senior</option>
        </select>

        <select value={pipelineFilter} onChange={(e) => setPipelineFilter(e.target.value)} className="filter-select pipeline-filter">
          <option value="all">All Pipelines</option>
          {pipelines.map(p => <option key={p} value={p}>{p}</option>)}
        </select>

        {skillFilter && (
          <div className="skill-tag-active">
            {skillFilter} <button onClick={() => setSkillFilter("")}>✕</button>
          </div>
        )}

        {selectedIds.length > 0 && (
          <div className="bulk-actions-bar">
            <span>{selectedIds.length} selected</span>
            <button onClick={bulkDelete} className="bulk-delete-btn">🗑️ Delete Selected</button>
            <button onClick={() => setSelectedIds([])} className="bulk-cancel-btn">✕</button>
          </div>
        )}
      </div>

      <ProfileForm
        addProfile={addProfile}
        editProfile={editProfile}
        editingProfile={editingProfile}
        setEditingProfile={setEditingProfile}
        pipelines={pipelines}
        addPipeline={addPipeline}
      />

      {selectedProfile && (
        <ProfileModal profile={selectedProfile} onClose={() => setSelectedProfile(null)} />
      )}

      {viewMode === 'grid' ? (
        <div className='profile-list'>
          {sortedProfiles.map(profile => (
            <ProfileCard
              key={profile.id}
              {...profile}
              deleteProfile={deleteProfile}
              toggleSave={toggleSave}
              onEdit={() => setEditingProfile(profile)}
              onClick={() => setSelectedProfile(profile)}
              onResumeUpload={handleResumeUpload}
              onGenerateBrief={handleGenerateBrief}
              isPrinting={printingId === profile.id}
              isSelected={selectedIds.includes(profile.id)}
              onToggleSelect={() => toggleSelect(profile.id)}
              highlightText={highlightText}
            />
          ))}
        </div>
      ) : (
        <KanbanBoard
          profiles={sortedProfiles}
          updateStatus={updateStatus}
          onCardClick={setSelectedProfile}
        />
      )}

      {toast && (
        <div className="toast">
          <span>{toast.message}</span>
          {toast.action && (
            <button className="undo-btn" onClick={toast.action.onClick}>
              {toast.action.label}
            </button>
          )}
        </div>
      )}

      {/* Subtle Background Bubbles */}
      <div className="bg-bubbles">
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
      </div>
    </div>
  );
}

export default App;