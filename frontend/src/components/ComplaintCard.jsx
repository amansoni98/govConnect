import { useState } from 'react';
import { createPortal } from 'react-dom';
import StatusBadge from './StatusBadge';
import api from '../api';

export default function ComplaintCard({ complaint, onDelete, onUpdate, isAdmin }) {
  const [expanded, setExpanded] = useState(false);
  const [imgModal, setImgModal] = useState(false);
  const [editing, setEditing] = useState(false);
  const [status, setStatus] = useState(complaint.status);
  const [department, setDepartment] = useState(complaint.department);
  const [saving, setSaving] = useState(false);

  const departments = [
    'Public Works Department','Electricity Department','Water Department',
    'Health Department','Education Department','Transport Department',
    'Law & Order','Revenue Department','General Administration'
  ];
  const statuses = ['Pending','Ongoing','Completed'];

  const handleSave = async () => {
    setSaving(true);
    const res = await api.updateComplaint(complaint.id, { status, department });
    setSaving(false);
    if (!res.error) {
      setEditing(false);
      onUpdate && onUpdate(complaint.id, res.complaint);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this complaint?')) return;
    await api.deleteComplaint(complaint.id);
    onDelete && onDelete(complaint.id);
  };

  const imgUrl = complaint.image_path ? api.imageUrl(complaint.image_path) : null;

  const openModal = () => {
    document.body.style.overflow = 'hidden';
    setImgModal(true);
  };

  const closeModal = () => {
    document.body.style.overflow = '';
    setImgModal(false);
  };

  return (
    <>
      <div className="glass-card p-5 animate-fade-in">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <StatusBadge status={status} />
              <span className="text-xs text-white/40 bg-white/5 px-2 py-0.5 rounded-full border border-white/10">
                {department}
              </span>
            </div>
            <h3 className="font-semibold text-white font-syne mt-2 truncate">{complaint.title}</h3>
            {isAdmin && (
              <p className="text-xs text-white/40 mt-0.5">By: {complaint.citizen_name}</p>
            )}
          </div>

          <div className="flex gap-2 items-center flex-shrink-0">
            {imgUrl && (
              <button
                onClick={openModal}
                className="text-xs text-orange-400 hover:text-orange-300 transition-colors bg-orange-500/10 hover:bg-orange-500/20 px-2 py-1 rounded-lg border border-orange-500/20"
              >
                📷 View
              </button>
            )}
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-white/50 hover:text-white transition-colors"
            >
              {expanded ? '▲ Less' : '▼ More'}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="mt-4 space-y-3 border-t border-white/5 pt-4">
            <p className="text-sm text-white/70 leading-relaxed">{complaint.description}</p>
            <p className="text-xs text-white/30">
              Filed: {new Date(complaint.created_at).toLocaleString('en-IN', {
                day: '2-digit', month: 'short', year: 'numeric',
                hour: '2-digit', minute: '2-digit', hour12: true
              })}
            </p>

            {isAdmin && (
              editing ? (
                <div className="space-y-3 pt-2">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-white/50 mb-1 block">Status</label>
                      <select
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                        className="input-field text-sm"
                      >
                        {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-white/50 mb-1 block">Department</label>
                      <select
                        value={department}
                        onChange={e => setDepartment(e.target.value)}
                        className="input-field text-sm"
                      >
                        {departments.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="btn-primary text-sm py-1.5 px-4"
                    >
                      {saving ? 'Saving…' : 'Save'}
                    </button>
                    <button
                      onClick={() => setEditing(false)}
                      className="btn-secondary text-sm py-1.5 px-4"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => setEditing(true)}
                    className="btn-secondary text-sm py-1.5 px-4"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    className="text-sm py-1.5 px-4 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    🗑 Delete
                  </button>
                </div>
              )
            )}
          </div>
        )}
      </div>

      {imgModal && imgUrl && createPortal(
        <div
          onClick={closeModal}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >

          <button
            onClick={closeModal}
            style={{
              position: 'fixed',
              top: '16px',
              right: '16px',
              zIndex: 100000,
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'white',
              fontSize: '20px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1,
            }}
          >
            ✕
          </button>
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '90vw',
              maxHeight: '90vh',
              background: 'rgba(10, 22, 40, 0.95)',
              border: '1px solid rgba(255, 153, 51, 0.25)',
              borderRadius: '16px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
            }}
          >
            <img
              src={imgUrl}
              alt="Complaint evidence"
              style={{
                maxWidth: '85vw',
                maxHeight: '80vh',
                borderRadius: '10px',
                objectFit: 'contain',
                display: 'block',
              }}
            />
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px', margin: 0 }}>
              Click outside or ✕ to close
            </p>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
