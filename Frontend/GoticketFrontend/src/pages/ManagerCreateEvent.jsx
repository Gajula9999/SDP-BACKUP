import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import config from "../config";

const ManagerCreateEvent = () => {
  const [eventData, setEventData] = useState({
    name: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    capacity: "",
    ticketPrice: "",
    category: "",
    imageUrl: ""
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  // Event categories for dropdown
  const eventCategories = [
    { value: "CONCERT", label: "🎵 Concert" },
    { value: "CONFERENCE", label: "📊 Conference" },
    { value: "WORKSHOP", label: "🔧 Workshop" },
    { value: "SEMINAR", label: "📚 Seminar" },
    { value: "SPORTS", label: "⚽ Sports" },
    { value: "FESTIVAL", label: "🎪 Festival" },
    { value: "EXHIBITION", label: "🖼️ Exhibition" },
    { value: "THEATER", label: "🎭 Theater" },
    { value: "NETWORKING", label: "🤝 Networking" },
    { value: "OTHER", label: "📋 Other" }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!eventData.name.trim()) newErrors.name = "Event name is required";
    if (!eventData.description.trim()) newErrors.description = "Description is required";
    if (!eventData.date) newErrors.date = "Event date is required";
    if (!eventData.time) newErrors.time = "Event time is required";
    if (!eventData.venue.trim()) newErrors.venue = "Venue is required";
    if (!eventData.capacity || eventData.capacity <= 0) newErrors.capacity = "Valid capacity is required";
    if (!eventData.ticketPrice || eventData.ticketPrice < 0) newErrors.ticketPrice = "Valid ticket price is required";
    if (!eventData.category) newErrors.category = "Event category is required";
    
    // Date validation - must be future date
    const selectedDate = new Date(`${eventData.date}T${eventData.time}`);
    const now = new Date();
    if (selectedDate <= now) {
      newErrors.date = "Event must be scheduled for a future date and time";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setMessage("Please fix the errors below");
      return;
    }
    
    setSaving(true);
    setMessage("");

    try {
      // Combine date and time into a single datetime string
      const eventDateTime = `${eventData.date}T${eventData.time}:00.000Z`;
      
      const payload = {
        name: eventData.name.trim(),
        description: eventData.description.trim(),
        date: eventDateTime, // Backend expects datetime
        venue: eventData.venue.trim(),
        capacity: parseInt(eventData.capacity),
        ticketPrice: parseFloat(eventData.ticketPrice),
        category: eventData.category,
        imageUrl: eventData.imageUrl.trim() || null
      };

      console.log("🔄 Creating event with payload:", payload);

      const response = await axios.post(`${config.BACKEND_URL}/api/events`, payload);
      
      console.log("✅ Event created successfully:", response.data);
      
      setMessage("Event created successfully! Redirecting to dashboard...");
      
      // Redirect to manager dashboard after 2 seconds
      setTimeout(() => {
        navigate("/manager");
      }, 2000);
      
    } catch (error) {
      console.error("❌ Event creation error:", error);
      if (error.response?.data?.message) {
        setMessage(`Failed to create event: ${error.response.data.message}`);
      } else if (error.response?.data?.error) {
        setMessage(`Failed to create event: ${error.response.data.error}`);
      } else {
        setMessage("Failed to create event. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleBackToDashboard = () => {
    navigate("/manager");
  };

  const styles = {
    container: { 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #0891b2 0%, #0284c7 50%, #0369a1 100%)",
      padding: "0",
      fontFamily: "Segoe UI, Roboto, sans-serif"
    },
    topBar: {
      background: "rgba(8, 145, 178, 0.95)",
      padding: "1rem 2rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backdropFilter: "blur(15px)",
      boxShadow: "0 4px 20px rgba(8, 145, 178, 0.3)",
      borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      position: "sticky",
      top: 0,
      zIndex: 1000
    },
    brandSection: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem"
    },
    brandIcon: {
      width: "40px",
      height: "40px",
      background: "linear-gradient(135deg, #f59e0b, #d97706)",
      borderRadius: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.4rem",
      fontWeight: "bold",
      color: "white",
      boxShadow: "0 2px 8px rgba(245, 158, 11, 0.3)"
    },
    brandText: {
      color: "white",
      fontSize: "1.7rem",
      fontWeight: "700",
      margin: 0,
      textShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
    },
    brandSubtext: {
      color: "rgba(255, 255, 255, 0.85)",
      fontSize: "0.9rem",
      margin: 0,
      fontWeight: "500"
    },
    backBtn: {
      background: "rgba(255, 255, 255, 0.15)",
      color: "white",
      border: "1px solid rgba(255, 255, 255, 0.3)",
      padding: "0.7rem 1.3rem",
      borderRadius: "10px",
      fontSize: "0.9rem",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      backdropFilter: "blur(5px)",
      boxShadow: "0 2px 8px rgba(255, 255, 255, 0.1)"
    },
    mainContent: {
      padding: "2rem",
      display: "flex",
      justifyContent: "center"
    },
    createEventCard: {
      background: "rgba(255, 255, 255, 0.95)",
      borderRadius: "24px",
      boxShadow: "0 8px 40px rgba(8, 145, 178, 0.25)",
      padding: "3rem 2.8rem",
      maxWidth: "800px",
      width: "100%",
      backdropFilter: "blur(15px)",
      border: "1px solid rgba(255, 255, 255, 0.3)"
    },
    header: {
      marginBottom: "2.5rem",
      textAlign: "center"
    },
    icon: {
      width: "80px",
      height: "80px",
      background: "linear-gradient(135deg, #0891b2, #0284c7)",
      borderRadius: "50%",
      fontSize: "2.5rem",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto 1.5rem auto",
      fontWeight: "700",
      boxShadow: "0 6px 24px rgba(8, 145, 178, 0.4)",
      border: "4px solid rgba(255, 255, 255, 0.9)"
    },
    title: {
      fontSize: "2rem",
      fontWeight: "800",
      color: "#0891b2",
      marginBottom: "0.5rem"
    },
    subtitle: {
      fontSize: "1.1rem",
      color: "#6b7280",
      marginBottom: "1.5rem"
    },
    form: {
      display: "grid",
      gap: "1.5rem"
    },
    row: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "1.5rem"
    },
    fullWidth: {
      gridColumn: "1 / -1"
    },
    label: {
      display: "block",
      fontSize: "1rem",
      color: "#0891b2",
      fontWeight: "700",
      marginBottom: "0.6rem"
    },
    input: {
      width: "100%",
      padding: "1.2rem 1.4rem",
      border: "2px solid #e5e7eb",
      borderRadius: "12px",
      fontSize: "1rem",
      fontFamily: "inherit",
      background: "rgba(255, 255, 255, 0.9)",
      transition: "all 0.3s",
      boxSizing: "border-box"
    },
    select: {
      width: "100%",
      padding: "1.2rem 1.4rem",
      border: "2px solid #e5e7eb",
      borderRadius: "12px",
      fontSize: "1rem",
      fontFamily: "inherit",
      background: "rgba(255, 255, 255, 0.9)",
      transition: "all 0.3s",
      boxSizing: "border-box",
      cursor: "pointer"
    },
    textarea: {
      width: "100%",
      padding: "1.2rem 1.4rem",
      border: "2px solid #e5e7eb",
      borderRadius: "12px",
      fontSize: "1rem",
      fontFamily: "inherit",
      background: "rgba(255, 255, 255, 0.9)",
      transition: "all 0.3s",
      boxSizing: "border-box",
      resize: "vertical",
      minHeight: "120px"
    },
    error: {
      color: "#dc2626",
      fontSize: "0.875rem",
      fontWeight: "600",
      marginTop: "0.25rem"
    },
    buttonContainer: {
      display: "flex",
      justifyContent: "center",
      gap: "1.5rem",
      marginTop: "2rem",
      flexWrap: "wrap"
    },
    createBtn: {
      background: "linear-gradient(135deg, #10b981, #059669)",
      color: "white",
      border: "none",
      padding: "1.2rem 3rem",
      borderRadius: "12px",
      fontWeight: "700",
      fontSize: "1.1rem",
      cursor: "pointer",
      boxShadow: "0 4px 15px rgba(16, 185, 129, 0.4)",
      transition: "all 0.3s",
      minWidth: "180px"
    },
    cancelBtn: {
      background: "rgba(8, 145, 178, 0.1)",
      color: "#0891b2",
      border: "2px solid rgba(8, 145, 178, 0.25)",
      padding: "1.2rem 3rem",
      borderRadius: "12px",
      fontWeight: "700",
      fontSize: "1.1rem",
      cursor: "pointer",
      transition: "all 0.3s",
      minWidth: "180px"
    },
    message: {
      marginTop: "2rem",
      color: "#10b981",
      fontWeight: "700",
      padding: "1.2rem",
      background: "rgba(16, 185, 129, 0.1)",
      borderRadius: "12px",
      border: "1px solid rgba(16, 185, 129, 0.3)",
      textAlign: "center"
    },
    errorMessage: {
      marginTop: "2rem",
      color: "#dc2626",
      fontWeight: "700",
      padding: "1.2rem",
      background: "rgba(220, 38, 38, 0.1)",
      borderRadius: "12px",
      border: "1px solid rgba(220, 38, 38, 0.3)",
      textAlign: "center"
    }
  };

  // Enhanced input handlers with focus effects
  const handleInputFocus = (e) => {
    e.target.style.borderColor = "#0891b2";
    e.target.style.boxShadow = "0 0 0 4px rgba(8, 145, 178, 0.12)";
  };

  const handleInputBlur = (e) => {
    e.target.style.borderColor = "#e5e7eb";
    e.target.style.boxShadow = "none";
  };

  // Button hover effects
  const handleButtonHover = (e, isHover, buttonType) => {
    if (isHover) {
      e.target.style.transform = "translateY(-2px) scale(1.02)";
      if (buttonType === 'create') {
        e.target.style.boxShadow = "0 6px 20px rgba(16, 185, 129, 0.5)";
      } else if (buttonType === 'cancel') {
        e.target.style.background = "rgba(8, 145, 178, 0.15)";
      } else if (buttonType === 'back') {
        e.target.style.background = "rgba(255, 255, 255, 0.25)";
        e.target.style.boxShadow = "0 4px 12px rgba(255, 255, 255, 0.2)";
      }
    } else {
      e.target.style.transform = "translateY(0) scale(1)";
      if (buttonType === 'create') {
        e.target.style.boxShadow = "0 4px 15px rgba(16, 185, 129, 0.4)";
      } else if (buttonType === 'cancel') {
        e.target.style.background = "rgba(8, 145, 178, 0.1)";
      } else if (buttonType === 'back') {
        e.target.style.background = "rgba(255, 255, 255, 0.15)";
        e.target.style.boxShadow = "0 2px 8px rgba(255, 255, 255, 0.1)";
      }
    }
  };

  // Get minimum date (today)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Get minimum time (if today is selected)
  const getMinTime = () => {
    const today = new Date();
    const selectedDate = new Date(eventData.date);
    
    if (selectedDate.toDateString() === today.toDateString()) {
      const hours = today.getHours().toString().padStart(2, '0');
      const minutes = today.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    }
    return "";
  };

  return (
    <div style={styles.container}>
      {/* Top Navigation Bar */}
      <div style={styles.topBar}>
        <div style={styles.brandSection}>
          <div style={styles.brandIcon}>🎫</div>
          <div>
            <div style={styles.brandText}>Go Ticket</div>
            <div style={styles.brandSubtext}>Manager Panel</div>
          </div>
        </div>
        
        <button 
          style={styles.backBtn}
          onClick={handleBackToDashboard}
          onMouseEnter={(e) => handleButtonHover(e, true, 'back')}
          onMouseLeave={(e) => handleButtonHover(e, false, 'back')}
        >
          <span>← Back to Dashboard</span>
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.createEventCard}>
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.icon}>➕</div>
            <div style={styles.title}>Create New Event</div>
            <div style={styles.subtitle}>
              Fill in the details below to create an exciting new event for your audience
            </div>
          </div>

          {/* Event Creation Form */}
          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Event Name & Category */}
            <div style={styles.row}>
              <div>
                <label style={styles.label}>🎭 Event Name *</label>
                <input
                  style={styles.input}
                  type="text"
                  name="name"
                  value={eventData.name}
                  onChange={handleChange}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  placeholder="Enter event name"
                  maxLength="100"
                />
                {errors.name && <div style={styles.error}>{errors.name}</div>}
              </div>
              
              <div>
                <label style={styles.label}>📂 Category *</label>
                <select
                  style={styles.select}
                  name="category"
                  value={eventData.category}
                  onChange={handleChange}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                >
                  <option value="">Select category</option>
                  {eventCategories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
                {errors.category && <div style={styles.error}>{errors.category}</div>}
              </div>
            </div>

            {/* Date & Time */}
            <div style={styles.row}>
              <div>
                <label style={styles.label}>📅 Event Date *</label>
                <input
                  style={styles.input}
                  type="date"
                  name="date"
                  value={eventData.date}
                  onChange={handleChange}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  min={getMinDate()}
                />
                {errors.date && <div style={styles.error}>{errors.date}</div>}
              </div>
              
              <div>
                <label style={styles.label}>🕒 Event Time *</label>
                <input
                  style={styles.input}
                  type="time"
                  name="time"
                  value={eventData.time}
                  onChange={handleChange}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  min={getMinTime()}
                />
                {errors.time && <div style={styles.error}>{errors.time}</div>}
              </div>
            </div>

            {/* Venue */}
            <div style={styles.fullWidth}>
              <label style={styles.label}>📍 Venue *</label>
              <input
                style={styles.input}
                type="text"
                name="venue"
                value={eventData.venue}
                onChange={handleChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                placeholder="Enter venue name and address"
                maxLength="200"
              />
              {errors.venue && <div style={styles.error}>{errors.venue}</div>}
            </div>

            {/* Capacity & Price */}
            <div style={styles.row}>
              <div>
                <label style={styles.label}>👥 Capacity *</label>
                <input
                  style={styles.input}
                  type="number"
                  name="capacity"
                  value={eventData.capacity}
                  onChange={handleChange}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  placeholder="Enter maximum capacity"
                  min="1"
                  max="100000"
                />
                {errors.capacity && <div style={styles.error}>{errors.capacity}</div>}
              </div>
              
              <div>
                <label style={styles.label}>💰 Ticket Price (₹) *</label>
                <input
                  style={styles.input}
                  type="number"
                  name="ticketPrice"
                  value={eventData.ticketPrice}
                  onChange={handleChange}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  placeholder="Enter ticket price"
                  min="0"
                  step="0.01"
                />
                {errors.ticketPrice && <div style={styles.error}>{errors.ticketPrice}</div>}
              </div>
            </div>

            {/* Description */}
            <div style={styles.fullWidth}>
              <label style={styles.label}>📝 Event Description *</label>
              <textarea
                style={styles.textarea}
                name="description"
                value={eventData.description}
                onChange={handleChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                placeholder="Describe your event - what attendees can expect, schedule, special features, etc."
                maxLength="1000"
              />
              {errors.description && <div style={styles.error}>{errors.description}</div>}
            </div>

            {/* Image URL (Optional) */}
            <div style={styles.fullWidth}>
              <label style={styles.label}>🖼️ Event Image URL (Optional)</label>
              <input
                style={styles.input}
                type="url"
                name="imageUrl"
                value={eventData.imageUrl}
                onChange={handleChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                placeholder="Enter image URL for your event poster"
              />
            </div>

            {/* Action Buttons */}
            <div style={styles.buttonContainer}>
              <button
                type="submit"
                style={styles.createBtn}
                disabled={saving}
                onMouseEnter={(e) => !saving && handleButtonHover(e, true, 'create')}
                onMouseLeave={(e) => !saving && handleButtonHover(e, false, 'create')}
              >
                {saving ? "🔄 Creating Event..." : "🎉 Create Event"}
              </button>
              
              <button
                type="button"
                style={styles.cancelBtn}
                onClick={handleBackToDashboard}
                disabled={saving}
                onMouseEnter={(e) => !saving && handleButtonHover(e, true, 'cancel')}
                onMouseLeave={(e) => !saving && handleButtonHover(e, false, 'cancel')}
              >
                ❌ Cancel
              </button>
            </div>
          </form>

          {/* Messages */}
          {message && (
            <div style={message.includes("success") ? styles.message : styles.errorMessage}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                <span>{message.includes("success") ? "✅" : "❌"}</span>
                <span>{message}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManagerCreateEvent;