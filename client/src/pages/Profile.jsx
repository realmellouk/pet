/* pages/Profile.jsx — Buyer/Seller account settings */
import { useState, useRef } from 'react';
import { useAuth }          from '../context/AuthContext';
import { authAPI }          from '../api/axios';
import {
  User, Mail, Camera, Save, KeyRound, Eye, EyeOff, PawPrint
} from 'lucide-react';
import toast from 'react-hot-toast';
import './Profile.css';

export default function Profile() {
  const { user, refreshUser } = useAuth();

  const [form, setForm] = useState({
    name:     user?.name     || '',
    email:    user?.email    || '',
  });
  const [passwords, setPasswords] = useState({
    current: '', next: '', confirm: '',
  });
  const [showPw,   setShowPw]   = useState(false);
  const [saving,   setSaving]   = useState(false);
  const [preview,  setPreview]  = useState(null);
  const [file,     setFile]     = useState(null);
  const fileRef = useRef();

  const handleField = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handlePwField = (e) => setPasswords(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleAvatar = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 2 * 1024 * 1024) {
      toast.error('Image must be under 2 MB');
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error('Name is required'); return; }

    if (passwords.next || passwords.current) {
      if (!passwords.current) { toast.error('Enter your current password'); return; }
      if (passwords.next.length < 6) { toast.error('New password must be at least 6 characters'); return; }
      if (passwords.next !== passwords.confirm) { toast.error('Passwords do not match'); return; }
    }

    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name.trim());
      if (passwords.current && passwords.next) {
        fd.append('current_password', passwords.current);
        fd.append('password',         passwords.next);
      }
      if (file) fd.append('avatar', file);

      await authAPI.updateProfile(fd);
      await refreshUser();
      toast.success('Profile updated!');
      setPasswords({ current: '', next: '', confirm: '' });
      setFile(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const avatarSrc = preview || user?.avatar;

  return (
    <div className="profile-page">
      <div className="profile-container">

        {/* Header */}
        <div className="profile-header">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar">
              {avatarSrc
                ? <img src={avatarSrc} alt="avatar" />
                : <span>{user?.name?.[0]?.toUpperCase()}</span>
              }
              <button
                type="button"
                className="profile-avatar-btn"
                onClick={() => fileRef.current?.click()}
                aria-label="Change avatar"
              >
                <Camera size={15} />
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleAvatar}
              />
            </div>
            <div className="profile-header-info">
              <h1>{user?.name}</h1>
              <span className={`profile-role-badge profile-role-${user?.role}`}>
                {user?.role === 'seller' ? 'Seller' : 'Buyer'}
              </span>
            </div>
          </div>
        </div>

        <form className="profile-form" onSubmit={handleSave}>

          {/* Account info */}
          <section className="profile-section">
            <h2 className="profile-section-title">
              <User size={18} /> Account Information
            </h2>

            <div className="profile-field">
              <label htmlFor="p-name">Full Name</label>
              <input
                id="p-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleField}
                placeholder="Your name"
                required
              />
            </div>

            <div className="profile-field profile-field--readonly">
              <label htmlFor="p-email">
                <Mail size={15} /> Email Address
              </label>
              <input
                id="p-email"
                type="email"
                value={form.email}
                readOnly
                tabIndex={-1}
              />
              <p className="profile-field-hint">Email cannot be changed.</p>
            </div>

            {user?.role === 'seller' && !user?.is_approved && (
              <div className="profile-approval-notice">
                <PawPrint size={16} />
                Your seller account is pending admin approval.
              </div>
            )}
          </section>

          {/* Change password */}
          <section className="profile-section">
            <h2 className="profile-section-title">
              <KeyRound size={18} /> Change Password
            </h2>
            <p className="profile-section-hint">Leave blank to keep your current password.</p>

            <div className="profile-field">
              <label htmlFor="p-cur">Current Password</label>
              <div className="profile-pw-wrap">
                <input
                  id="p-cur"
                  type={showPw ? 'text' : 'password'}
                  name="current"
                  value={passwords.current}
                  onChange={handlePwField}
                  placeholder="Enter current password"
                  autoComplete="current-password"
                />
              </div>
            </div>

            <div className="profile-field">
              <label htmlFor="p-new">New Password</label>
              <div className="profile-pw-wrap">
                <input
                  id="p-new"
                  type={showPw ? 'text' : 'password'}
                  name="next"
                  value={passwords.next}
                  onChange={handlePwField}
                  placeholder="At least 6 characters"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="profile-pw-toggle"
                  onClick={() => setShowPw(v => !v)}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="profile-field">
              <label htmlFor="p-confirm">Confirm New Password</label>
              <input
                id="p-confirm"
                type={showPw ? 'text' : 'password'}
                name="confirm"
                value={passwords.confirm}
                onChange={handlePwField}
                placeholder="Repeat new password"
                autoComplete="new-password"
              />
            </div>
          </section>

          <button
            type="submit"
            className="btn btn-primary profile-save-btn"
            disabled={saving}
          >
            <Save size={16} />
            {saving ? 'Saving…' : 'Save Changes'}
          </button>

        </form>
      </div>
    </div>
  );
}
