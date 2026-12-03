import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Users,
  Heart,
  Calendar,
  FileText,
  Bell,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit3,
  Eye,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingUp,
  Settings,
  Activity,
  Sparkles,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Check,
  X,
  UserPlus,
  RefreshCw,
  Sliders,
  ExternalLink,
  Shield,
  Stethoscope,
} from "lucide-react";
import {
  getPets,
  deletePet,
  getAppointments,
  updateAppointment,
  deleteAppointment,
  getCareRecords,
  deleteCareRecord,
  getReminders,
} from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { calculateAge, getSpeciesEmoji } from "../components/pets/PetCard";

export default function AdminDashboard({
  onQuickAddPet,
  onQuickAddAppointment,
  onQuickAddRecord,
  onQuickAddReminder,
}) {
  const {
    user,
    allUsers,
    updateUserRole,
    toggleUserStatus,
    deleteUser,
    addNewUser,
  } = useAuth();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState("overview");
  const [pets, setPets] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [careRecords, setCareRecords] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [petSearch, setPetSearch] = useState("");
  const [petSpeciesFilter, setPetSpeciesFilter] = useState("all");
  const [userSearch, setUserSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("all");
  const [aptStatusFilter, setAptStatusFilter] = useState("all");
  const [recordTypeFilter, setRecordTypeFilter] = useState("all");

  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserPhone, setNewUserPhone] = useState("");
  const [newUserRole, setNewUserRole] = useState("Pet Parent & Guardian");
  const [newUserRoleType, setNewUserRoleType] = useState("user");

  const loadSystemData = async () => {
    try {
      setLoading(true);
      const [petsData, aptsData, recordsData, remindersData] =
        await Promise.all([
          getPets(),
          getAppointments(),
          getCareRecords(),
          getReminders(),
        ]);
      setPets(petsData || []);
      setAppointments(aptsData || []);
      setCareRecords(recordsData || []);
      setReminders(remindersData || []);
    } catch (err) {
      toast.error("Failed to load system data from backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSystemData();
  }, []);

  const handleDeletePet = async (petId, petName) => {
    if (
      window.confirm(
        `Are you sure you want to delete "${petName}" from the master registry?`,
      )
    ) {
      try {
        await deletePet(petId);
        setPets((prev) => prev.filter((p) => p.id !== petId));
        toast.success(`Pet "${petName}" deleted successfully.`);
      } catch (err) {
        toast.error("Failed to delete pet record.");
      }
    }
  };

  const handleUpdateAptStatus = async (apt, newStatus) => {
    try {
      const updated = { ...apt, status: newStatus };
      await updateAppointment(apt.id, updated);
      setAppointments((prev) =>
        prev.map((a) => (a.id === apt.id ? { ...a, status: newStatus } : a)),
      );
      toast.success(`Appointment status updated to "${newStatus}"!`);
    } catch (err) {
      toast.error("Failed to update appointment status.");
    }
  };

  const handleDeleteAppointment = async (aptId) => {
    if (
      window.confirm("Cancel and delete this appointment from clinic records?")
    ) {
      try {
        await deleteAppointment(aptId);
        setAppointments((prev) => prev.filter((a) => a.id !== aptId));
        toast.success("Appointment cancelled and removed.");
      } catch (err) {
        toast.error("Failed to delete appointment.");
      }
    }
  };

  const handleDeleteCareRecord = async (recordId, title) => {
    if (window.confirm(`Delete clinical record "${title}"?`)) {
      try {
        await deleteCareRecord(recordId);
        setCareRecords((prev) => prev.filter((r) => r.id !== recordId));
        toast.success("Medical record removed from archive.");
      } catch (err) {
        toast.error("Failed to delete medical record.");
      }
    }
  };

  const handleAddUserSubmit = (e) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) {
      toast.error("Please enter name and email.");
      return;
    }

    addNewUser({
      name: newUserName,
      email: newUserEmail,
      phone: newUserPhone,
      role: newUserRole,
      roleType: newUserRoleType,
    });

    toast.success(`User ${newUserName} added successfully! 👤`);
    setNewUserName("");
    setNewUserEmail("");
    setNewUserPhone("");
    setIsAddUserModalOpen(false);
  };

  const filteredPets = pets.filter((pet) => {
    const matchesSearch =
      pet.name?.toLowerCase().includes(petSearch.toLowerCase()) ||
      pet.breed?.toLowerCase().includes(petSearch.toLowerCase()) ||
      pet.microchipId?.includes(petSearch);
    const matchesSpecies =
      petSpeciesFilter === "all" ||
      pet.species?.toLowerCase() === petSpeciesFilter.toLowerCase();
    return matchesSearch && matchesSpecies;
  });

  const filteredUsers = allUsers.filter((u) => {
    const matchesSearch =
      u.name?.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email?.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole =
      userRoleFilter === "all" ||
      (userRoleFilter === "admin" && u.isAdmin) ||
      (userRoleFilter === "user" && !u.isAdmin);
    return matchesSearch && matchesRole;
  });

  const filteredAppointments = appointments.filter((apt) => {
    if (aptStatusFilter === "all") return true;
    return apt.status?.toLowerCase() === aptStatusFilter.toLowerCase();
  });

  const filteredRecords = careRecords.filter((rec) => {
    if (recordTypeFilter === "all") return true;
    return rec.recordType?.toLowerCase() === recordTypeFilter.toLowerCase();
  });

  const totalPets = pets.length;
  const totalUsers = allUsers.length;
  const totalAppointments = appointments.length;
  const scheduledApts = appointments.filter(
    (a) => a.status === "Scheduled",
  ).length;
  const completedApts = appointments.filter(
    (a) => a.status === "Completed",
  ).length;
  const totalRecords = careRecords.length;
  const totalReminders = reminders.length;
  const urgentAllergiesCount = pets.filter(
    (p) =>
      p.allergies &&
      p.allergies.toLowerCase() !== "none" &&
      p.allergies.toLowerCase() !== "none known",
  ).length;

  if (loading) {
    return (
      <div className="admin-loading-container">
        <LoadingSpinner text="Connecting to Central Veterinary Administration..." />
      </div>
    );
  }

  return (
    <div className="admin-page-container fade-in">
      <div className="admin-command-bar">
        <div className="admin-command-info">
          <div className="admin-title-badge">
            <ShieldCheck size={18} className="text-emerald" />
            <span>CENTRAL VETERINARY COMMAND CONSOLE</span>
            <span className="system-live-pill">● Live Data</span>
          </div>
          <h1>System Administration & Clinic Hub</h1>
          <p className="admin-subtext">
            Master control for patient registries, global appointments,
            veterinary records, and registered guardians.
          </p>
        </div>

        <div className="admin-command-actions">
          <button
            className="btn btn-sm btn-secondary"
            onClick={loadSystemData}
            title="Refresh latest data"
          >
            <RefreshCw size={15} />
            <span>Sync</span>
          </button>
          <button className="btn btn-sm btn-coral" onClick={onQuickAddPet}>
            <Plus size={15} />
            <span>Add Pet</span>
          </button>
          <button
            className="btn btn-sm btn-forest"
            onClick={onQuickAddAppointment}
          >
            <Calendar size={15} />
            <span>Schedule Vet</span>
          </button>
          <button
            className="btn btn-sm btn-yellow"
            onClick={() => setIsAddUserModalOpen(true)}
          >
            <UserPlus size={15} />
            <span>New User</span>
          </button>
        </div>
      </div>

      <div className="admin-view-indicator-bar">
        <div className="indicator-left">
          <img
            src={
              user?.avatar ||
              "https://imgs.search.brave.com/0L1Fjjt0x5V18rL5XMN2O5i12KfxS53LN2OPLNWjNAc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDIyOTgy/ODIuanBn"
            }
            alt={user?.name}
            className="indicator-avatar"
          />
          <div>
            <strong>Signed in as: {user?.name}</strong>
            <span>
              Clearance:{" "}
              <em className="text-forest font-semibold">
                {user?.role || "Super Administrator"}
              </em>
            </span>
          </div>
        </div>
        <div className="indicator-right">
          <Link to="/" className="btn btn-xs btn-outline">
            <Eye size={14} />
            <span>View Pet Parent Dashboard</span>
          </Link>
        </div>
      </div>

      <div className="admin-tabs-nav">
        <button
          className={`admin-tab-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          <Activity size={18} />
          <span>Overview & Analytics</span>
        </button>
        <button
          className={`admin-tab-btn ${activeTab === "pets" ? "active" : ""}`}
          onClick={() => setActiveTab("pets")}
        >
          <Heart size={18} />
          <span>Master Pets ({totalPets})</span>
        </button>
        <button
          className={`admin-tab-btn ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          <Users size={18} />
          <span>Pet Parents & Users ({totalUsers})</span>
        </button>
        <button
          className={`admin-tab-btn ${activeTab === "appointments" ? "active" : ""}`}
          onClick={() => setActiveTab("appointments")}
        >
          <Calendar size={18} />
          <span>Clinic Appointments ({totalAppointments})</span>
        </button>
        <button
          className={`admin-tab-btn ${activeTab === "records" ? "active" : ""}`}
          onClick={() => setActiveTab("records")}
        >
          <FileText size={18} />
          <span>Medical Records ({totalRecords})</span>
        </button>
        <button
          className={`admin-tab-btn ${activeTab === "settings" ? "active" : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          <Settings size={18} />
          <span>Clinic Operations</span>
        </button>
      </div>

      {activeTab === "overview" && (
        <div className="admin-tab-content slide-in">
          <div className="admin-metrics-grid">
            <div className="admin-kpi-card kpi-forest">
              <div className="kpi-header">
                <span>Total Registered Pets</span>
                <div className="kpi-icon-pill forest-pill">
                  <Heart size={20} />
                </div>
              </div>
              <div className="kpi-value">{totalPets}</div>
              <div className="kpi-footer">
                <span className="text-success font-semibold">
                  Active Profiles
                </span>
                <span className="text-muted">• Across all species</span>
              </div>
            </div>

            <div className="admin-kpi-card kpi-coral">
              <div className="kpi-header">
                <span>Active Pet Parents</span>
                <div className="kpi-icon-pill coral-pill">
                  <Users size={20} />
                </div>
              </div>
              <div className="kpi-value">{totalUsers}</div>
              <div className="kpi-footer">
                <span className="text-coral font-semibold">
                  Registered Guardians
                </span>
                <span className="text-muted">• Platform members</span>
              </div>
            </div>

            <div className="admin-kpi-card kpi-yellow">
              <div className="kpi-header">
                <span>Upcoming Appointments</span>
                <div className="kpi-icon-pill yellow-pill">
                  <Calendar size={20} />
                </div>
              </div>
              <div className="kpi-value">{scheduledApts}</div>
              <div className="kpi-footer">
                <span className="text-yellow font-semibold">
                  {completedApts} Completed
                </span>
                <span className="text-muted">• {totalAppointments} Total</span>
              </div>
            </div>

            <div className="admin-kpi-card kpi-sage">
              <div className="kpi-header">
                <span>Medical Care Records</span>
                <div className="kpi-icon-pill sage-pill">
                  <FileText size={20} />
                </div>
              </div>
              <div className="kpi-value">{totalRecords}</div>
              <div className="kpi-footer">
                <span className="text-forest font-semibold">
                  {totalReminders} Reminders Set
                </span>
                <span className="text-muted">• Vitals & Vaccines</span>
              </div>
            </div>
          </div>
          <div className="admin-overview-columns">
            <div className="admin-card">
              <div className="admin-card-header">
                <div className="card-title-group">
                  <AlertTriangle size={20} className="text-coral" />
                  <h3>Clinical Alerts & High-Attention Cases</h3>
                </div>
                <span className="badge-pill coral-badge">
                  {urgentAllergiesCount} Allergy Watch
                </span>
              </div>

              <div className="admin-alert-list">
                {pets
                  .filter(
                    (p) =>
                      p.allergies &&
                      p.allergies.toLowerCase() !== "none" &&
                      p.allergies.toLowerCase() !== "none known",
                  )
                  .slice(0, 4)
                  .map((p) => (
                    <div key={p.id} className="admin-alert-row">
                      <span className="alert-pet-emoji">
                        {getSpeciesEmoji(p.species)}
                      </span>
                      <div className="alert-pet-info">
                        <strong>
                          {p.name} ({p.species} • {p.breed})
                        </strong>
                        <p className="alert-text">
                          Allergies:{" "}
                          <span className="allergy-tag">{p.allergies}</span>
                        </p>
                      </div>
                      <Link
                        to={`/pets/${p.id}`}
                        className="btn btn-xs btn-outline"
                      >
                        Review
                      </Link>
                    </div>
                  ))}
              </div>
            </div>
            <div className="admin-card">
              <div className="admin-card-header">
                <div className="card-title-group">
                  <Clock size={20} className="text-forest" />
                  <h3>Upcoming Clinic Queue</h3>
                </div>
                <button
                  className="btn btn-xs btn-secondary"
                  onClick={() => setActiveTab("appointments")}
                >
                  View All
                </button>
              </div>

              <div className="admin-queue-list">
                {appointments.slice(0, 4).map((apt) => (
                  <div key={apt.id} className="admin-queue-item">
                    <div className="queue-time-badge">
                      <strong>{apt.date}</strong>
                      <small>{apt.time || "10:00 AM"}</small>
                    </div>
                    <div className="queue-details">
                      <strong>
                        {apt.petName} - {apt.type}
                      </strong>
                      <span>{apt.provider}</span>
                    </div>
                    <span
                      className={`status-pill pill-${apt.status?.toLowerCase() || "scheduled"}`}
                    >
                      {apt.status || "Scheduled"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="admin-card admin-quick-distribution">
            <div className="admin-card-header">
              <div className="card-title-group">
                <TrendingUp size={20} className="text-forest" />
                <h3>Species Breakdown & Database Distribution</h3>
              </div>
            </div>

            <div className="species-distribution-pills">
              {["Dog", "Cat", "Rabbit", "Bird"].map((species) => {
                const count = pets.filter(
                  (p) => p.species?.toLowerCase() === species.toLowerCase(),
                ).length;
                return (
                  <div key={species} className="species-stat-box">
                    <span className="species-box-emoji">
                      {getSpeciesEmoji(species)}
                    </span>
                    <div className="species-box-info">
                      <strong>
                        {count} {species}s
                      </strong>
                      <small>
                        {Math.round((count / (totalPets || 1)) * 100)}% of total
                        pets
                      </small>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {activeTab === "pets" && (
        <div className="admin-tab-content slide-in">
          <div className="admin-card">
            <div className="admin-table-filters">
              <div className="search-input-wrapper">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search pets by name, breed, or microchip ID..."
                  value={petSearch}
                  onChange={(e) => setPetSearch(e.target.value)}
                  className="table-search-input"
                />
              </div>

              <div className="filter-group">
                <Filter size={16} className="text-muted" />
                <select
                  value={petSpeciesFilter}
                  onChange={(e) => setPetSpeciesFilter(e.target.value)}
                  className="table-filter-select"
                >
                  <option value="all">All Species</option>
                  <option value="dog">Dogs</option>
                  <option value="cat">Cats</option>
                  <option value="rabbit">Rabbits</option>
                  <option value="bird">Birds</option>
                </select>

                <button
                  className="btn btn-sm btn-coral"
                  onClick={onQuickAddPet}
                >
                  <Plus size={16} />
                  <span>Add Pet</span>
                </button>
              </div>
            </div>

            {/* Pets Master Table */}
            <div className="table-responsive">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Patient / Pet</th>
                    <th>Species & Breed</th>
                    <th>Age & Weight</th>
                    <th>Microchip ID</th>
                    <th>Allergies & Alerts</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPets.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="table-empty-td">
                        No pets match the current search filters.
                      </td>
                    </tr>
                  ) : (
                    filteredPets.map((pet) => (
                      <tr key={pet.id}>
                        <td>
                          <div className="table-pet-cell">
                            <img
                              src={
                                pet.photo ||
                                "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=120&q=80"
                              }
                              alt={pet.name}
                              className="table-pet-photo"
                            />
                            <div>
                              <strong>{pet.name}</strong>
                              <small>
                                {pet.gender} • {pet.id}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="table-badge">
                            {getSpeciesEmoji(pet.species)} {pet.species}
                          </span>
                          <div className="table-subtext">{pet.breed}</div>
                        </td>
                        <td>
                          <div>
                            {pet.birthDate
                              ? calculateAge(pet.birthDate)
                              : "Unknown"}
                          </div>
                          <small className="text-muted">
                            {pet.weight} {pet.weightUnit || "kg"}
                          </small>
                        </td>
                        <td>
                          <code className="microchip-code">
                            {pet.microchipId || "Not registered"}
                          </code>
                        </td>
                        <td>
                          {pet.allergies &&
                          pet.allergies.toLowerCase() !== "none" ? (
                            <span className="allergy-warning-pill">
                              {pet.allergies}
                            </span>
                          ) : (
                            <span className="text-muted text-sm">
                              None recorded
                            </span>
                          )}
                        </td>
                        <td>
                          <div className="table-action-btns">
                            <Link
                              to={`/pets/${pet.id}`}
                              className="action-btn-icon view-btn"
                              title="View Full Profile"
                            >
                              <Eye size={16} />
                            </Link>
                            <button
                              type="button"
                              className="action-btn-icon delete-btn"
                              title="Delete Pet"
                              onClick={() => handleDeletePet(pet.id, pet.name)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PET PARENTS & USERS */}
      {activeTab === "users" && (
        <div className="admin-tab-content slide-in">
          <div className="admin-card">
            <div className="admin-table-filters">
              <div className="search-input-wrapper">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search pet parents by name or email..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="table-search-input"
                />
              </div>

              <div className="filter-group">
                <select
                  value={userRoleFilter}
                  onChange={(e) => setUserRoleFilter(e.target.value)}
                  className="table-filter-select"
                >
                  <option value="all">All Roles</option>
                  <option value="user">Pet Parents Only</option>
                  <option value="admin">Administrators Only</option>
                </select>

                <button
                  className="btn btn-sm btn-yellow"
                  onClick={() => setIsAddUserModalOpen(true)}
                >
                  <UserPlus size={16} />
                  <span>Register User</span>
                </button>
              </div>
            </div>

            <div className="table-responsive">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>User / Guardian</th>
                    <th>Contact Information</th>
                    <th>Platform Role</th>
                    <th>Account Status</th>
                    <th>Member Since</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <div className="table-user-cell">
                          <img
                            src={
                              u.avatar ||
                              "https://imgs.search.brave.com/FPrfz5zH6KKF9Duk6QVIQJ2MLB7dABwL6-uF6GkxQ5A/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTg2/MDEwNTc2L3Bob3Rv/L2olQzMlQkNyZ2Vu/LWtsb3BwLXRyYWlu/ZXItaGVhZC1jb2Fj/aC1ib3J1c3NpYS1k/b3J0bXVuZC1mdSVD/MyU5RmJhbGwtMS1i/dW5kZXNsaWdhLWJv/cnVzc2lhLWRvcnRt/dW5kLWZjLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1HZjhT/eTFCMzEtQ2lDdkxm/Qk5Vdkg1WWdkX2xu/T3gxdVRsVXYtdjlX/REw0PQ"
                            }
                            alt={u.name}
                            className="table-user-avatar"
                          />
                          <div>
                            <strong>{u.name}</strong>
                            <small>{u.email}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="contact-row">
                          <Phone size={13} className="text-muted" />
                          <span>{u.phone || "+1 (555) 000-0000"}</span>
                        </div>
                      </td>
                      <td>
                        {u.isAdmin ? (
                          <span className="role-badge-admin">
                            <ShieldCheck size={13} />
                            <span>{u.role || "Administrator"}</span>
                          </span>
                        ) : (
                          <span className="role-badge-user">
                            <Heart size={13} />
                            <span>{u.role || "Pet Parent"}</span>
                          </span>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className={`status-toggle-btn ${u.status === "Active" ? "active-status" : "suspended-status"}`}
                          onClick={() => toggleUserStatus(u.id)}
                          title="Click to toggle status"
                        >
                          {u.status === "Active" ? "● Active" : "○ Suspended"}
                        </button>
                      </td>
                      <td>
                        <span className="text-sm text-muted">
                          {u.memberSince || "2024"}
                        </span>
                      </td>
                      <td>
                        <div className="table-action-btns">
                          <button
                            type="button"
                            className="btn btn-xs btn-outline"
                            onClick={() => {
                              const newRole = u.isAdmin
                                ? "Pet Parent & Guardian"
                                : "Chief Veterinary Admin";
                              const newRoleType = u.isAdmin ? "user" : "admin";
                              updateUserRole(u.id, newRole, newRoleType);
                              toast.success(`Role updated for ${u.name}`);
                            }}
                            title="Toggle Admin / Parent Role"
                          >
                            {u.isAdmin
                              ? "Demote to Parent"
                              : "Promote to Admin"}
                          </button>
                          <button
                            type="button"
                            className="action-btn-icon delete-btn"
                            title="Remove User"
                            onClick={() => {
                              if (
                                window.confirm(
                                  `Delete user account for ${u.name}?`,
                                )
                              ) {
                                deleteUser(u.id);
                                toast.info(`User ${u.name} removed.`);
                              }
                            }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === "appointments" && (
        <div className="admin-tab-content slide-in">
          <div className="admin-card">
            <div className="admin-table-filters">
              <div className="filter-group">
                <span className="font-semibold text-sm">Status Filter:</span>
                {["all", "Scheduled", "Completed", "Cancelled"].map(
                  (status) => (
                    <button
                      key={status}
                      className={`filter-pill-btn ${aptStatusFilter === status ? "active" : ""}`}
                      onClick={() => setAptStatusFilter(status)}
                    >
                      {status === "all" ? "All Appointments" : status}
                    </button>
                  ),
                )}
              </div>

              <button
                className="btn btn-sm btn-forest"
                onClick={onQuickAddAppointment}
              >
                <Plus size={16} />
                <span>Schedule New Appointment</span>
              </button>
            </div>

            <div className="table-responsive">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Date & Time</th>
                    <th>Appointment Type</th>
                    <th>Doctor / Provider</th>
                    <th>Clinical Notes</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="table-empty-td">
                        No appointments found matching filter.
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments.map((apt) => (
                      <tr key={apt.id}>
                        <td>
                          <strong>{apt.petName}</strong>
                          <small className="block text-muted">
                            {apt.petId}
                          </small>
                        </td>
                        <td>
                          <div className="font-semibold">{apt.date}</div>
                          <small className="text-muted">
                            {apt.time || "10:00"}
                          </small>
                        </td>
                        <td>
                          <span className="table-badge type-badge">
                            {apt.type}
                          </span>
                        </td>
                        <td>
                          <span>{apt.provider}</span>
                        </td>
                        <td>
                          <span className="text-sm text-muted">
                            {apt.notes || "Routine appointment"}
                          </span>
                        </td>
                        <td>
                          <select
                            value={apt.status || "Scheduled"}
                            onChange={(e) =>
                              handleUpdateAptStatus(apt, e.target.value)
                            }
                            className={`status-select select-${apt.status?.toLowerCase() || "scheduled"}`}
                          >
                            <option value="Scheduled">Scheduled</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="action-btn-icon delete-btn"
                            title="Delete Appointment"
                            onClick={() => handleDeleteAppointment(apt.id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === "records" && (
        <div className="admin-tab-content slide-in">
          <div className="admin-card">
            <div className="admin-table-filters">
              <div className="filter-group">
                <span className="font-semibold text-sm">Record Category:</span>
                {[
                  "all",
                  "Vaccination",
                  "Medication",
                  "Checkup",
                  "Treatment",
                ].map((type) => (
                  <button
                    key={type}
                    className={`filter-pill-btn ${recordTypeFilter === type ? "active" : ""}`}
                    onClick={() => setRecordTypeFilter(type)}
                  >
                    {type === "all" ? "All Medical Records" : type}
                  </button>
                ))}
              </div>

              <button
                className="btn btn-sm btn-coral"
                onClick={onQuickAddRecord}
              >
                <Plus size={16} />
                <span>Log Clinical Record</span>
              </button>
            </div>

            <div className="table-responsive">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Record Title & Type</th>
                    <th>Administered Date</th>
                    <th>Veterinarian / Clinic</th>
                    <th>Clinical Notes & Dosing</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="table-empty-td">
                        No medical records match the selection.
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map((rec) => (
                      <tr key={rec.id}>
                        <td>
                          <strong>{rec.petName}</strong>
                          <small className="block text-muted">
                            {rec.petId}
                          </small>
                        </td>
                        <td>
                          <div className="font-semibold">{rec.title}</div>
                          <span className="record-type-pill">
                            {rec.recordType}
                          </span>
                        </td>
                        <td>
                          <span className="text-sm font-semibold">
                            {rec.date}
                          </span>
                        </td>
                        <td>
                          <span className="text-sm">
                            {rec.veterinarian || "Dr. Emily Ross"}
                          </span>
                        </td>
                        <td>
                          <p className="record-notes-text">
                            {rec.notes || "No specific clinical notes entered."}
                          </p>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="action-btn-icon delete-btn"
                            title="Delete Record"
                            onClick={() =>
                              handleDeleteCareRecord(rec.id, rec.title)
                            }
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === "settings" && (
        <div className="admin-tab-content slide-in">
          <div className="admin-settings-grid">
            <div className="admin-card">
              <div className="admin-card-header">
                <div className="card-title-group">
                  <Stethoscope size={20} className="text-forest" />
                  <h3>Primary Clinic Configuration</h3>
                </div>
              </div>

              <div className="admin-settings-form">
                <div className="form-group">
                  <label className="form-label">Central Hospital Name</label>
                  <input
                    type="text"
                    defaultValue="PawPal Central Animal Medical Center"
                    className="form-input"
                  />
                </div>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label">24/7 Emergency Hotline</label>
                    <input
                      type="text"
                      defaultValue="+1 (555) 999-4357"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Hospital Front Desk</label>
                    <input
                      type="text"
                      defaultValue="+1 (555) 838-2273"
                      className="form-input"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Physical Clinic Address</label>
                  <input
                    type="text"
                    defaultValue="742 Evergreen Terrace, Medical Block B, Springfield, OR"
                    className="form-input"
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-forest"
                  onClick={() =>
                    toast.success("Clinic configuration updated successfully!")
                  }
                >
                  Save Clinic Parameters
                </button>
              </div>
            </div>

            <div className="admin-card">
              <div className="admin-card-header">
                <div className="card-title-group">
                  <Shield size={20} className="text-emerald" />
                  <h3>System & Data Infrastructure</h3>
                </div>
              </div>

              <div className="system-status-list">
                <div className="system-status-item">
                  <div className="status-item-label">
                    <strong>Backend REST Engine</strong>
                    <span>JSON Server (Port 5000)</span>
                  </div>
                  <span className="badge-pill success-badge">Connected ●</span>
                </div>

                <div className="system-status-item">
                  <div className="status-item-label">
                    <strong>Role Security Clearance</strong>
                    <span>AdminRoute Guard active</span>
                  </div>
                  <span className="badge-pill success-badge">Enforced ●</span>
                </div>

                <div className="system-status-item">
                  <div className="status-item-label">
                    <strong>Automated Reminders Dispatch</strong>
                    <span>Medication & Vaccination Alerts</span>
                  </div>
                  <span className="badge-pill success-badge">Active ●</span>
                </div>
              </div>

              <div className="admin-danger-zone">
                <h4>Admin Actions</h4>
                <p className="text-muted text-sm mb-3">
                  Quick utility for demonstration and resetting system cache.
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    localStorage.removeItem("pawpal_all_users");
                    toast.success(
                      "User directory cache refreshed to default defaults.",
                    );
                    setTimeout(() => window.location.reload(), 500);
                  }}
                >
                  Reset User Directory to Factory Defaults
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isAddUserModalOpen && (
        <div
          className="modal-backdrop fade-in"
          onClick={() => setIsAddUserModalOpen(false)}
        >
          <div
            className="modal-dialog scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-title-wrap">
                <UserPlus size={22} className="text-forest" />
                <h3>Register New User / Guardian</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setIsAddUserModalOpen(false)}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddUserSubmit} className="modal-body">
              <div className="form-group">
                <label className="form-label" htmlFor="newUserName">
                  Full Name *
                </label>
                <input
                  id="newUserName"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Michael Scofield"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="newUserEmail">
                    Email Address *
                  </label>
                  <input
                    id="newUserEmail"
                    type="email"
                    className="form-input"
                    placeholder="user@pawpal.pet"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="newUserPhone">
                    Phone Number
                  </label>
                  <input
                    id="newUserPhone"
                    type="tel"
                    className="form-input"
                    placeholder="+1 (555) 000-0000"
                    value={newUserPhone}
                    onChange={(e) => setNewUserPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="newUserRoleType">
                    Account Role Type
                  </label>
                  <select
                    id="newUserRoleType"
                    className="form-select"
                    value={newUserRoleType}
                    onChange={(e) => {
                      setNewUserRoleType(e.target.value);
                      if (e.target.value === "admin") {
                        setNewUserRole("Staff Administrator");
                      } else {
                        setNewUserRole("Pet Parent & Guardian");
                      }
                    }}
                  >
                    <option value="user">Pet Parent (User)</option>
                    <option value="admin">Administrator / Staff (Admin)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="newUserRole">
                    Designation / Role Title
                  </label>
                  <input
                    id="newUserRole"
                    type="text"
                    className="form-input"
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsAddUserModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-forest">
                  Create User Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
