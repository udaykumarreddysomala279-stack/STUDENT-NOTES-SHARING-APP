import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiBookmark, FiMessageCircle, FiEye, FiDownload, FiFileText } from 'react-icons/fi';
import { interactionsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './NoteCard.css';

const subjectColors = {
  'Mathematics': '#d97706',
  'Computer Science': '#1d4ed8',
  'Physics': '#7c3aed',
  'Chemistry': '#15803d',
  'Biology': '#059669',
  'History': '#92400e',
  'Economics': '#c2410c',
  'Literature': '#be185d',
  'Data Science': '#0369a1',
  'Engineering': '#4338ca',
};

const formatSize = (bytes) => {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
};

const NoteCard = ({ note, onUpdate }) => {
  const { isAuthenticated } = useAuth();
  const [liked, setLiked] = useState(note.isLiked || false);
  const [saved, setSaved] = useState(note.isSaved || false);
  const [likesCount, setLikesCount] = useState(note.likesCount || 0);
  const [savesCount, setSavesCount] = useState(note.savesCount || 0);
  const [loading, setLoading] = useState(false);

  const color = subjectColors[note.subject] || '#d97706';

  const handleLike = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.error('Please sign in to like notes');
    if (loading) return;
    setLoading(true);
    try {
      if (liked) {
        await interactionsAPI.unlike(note._id);
        setLiked(false);
        setLikesCount(prev => Math.max(0, prev - 1));
      } else {
        await interactionsAPI.like(note._id);
        setLiked(true);
        setLikesCount(prev => prev + 1);
      }
    } catch {
      toast.error('Failed to update like');
    }
    setLoading(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.error('Please sign in to save notes');
    if (loading) return;
    setLoading(true);
    try {
      if (saved) {
        await interactionsAPI.unsave(note._id);
        setSaved(false);
        setSavesCount(prev => Math.max(0, prev - 1));
        toast.success('Removed from saved');
      } else {
        await interactionsAPI.save(note._id);
        setSaved(true);
        setSavesCount(prev => prev + 1);
        toast.success('Note saved!');
      }
    } catch {
      toast.error('Failed to update save');
    }
    setLoading(false);
  };

  return (
    <motion.div
      className="note-card"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
    >
      {/* Left bookmark strip */}
      <div className="note-card-strip" style={{ background: color }} />

      <Link to={`/notes/${note._id}`} className="note-card-body">
        {/* Header */}
        <div className="note-card-header">
          <span
            className="note-subject-badge"
            style={{ color, borderColor: `${color}55`, background: `${color}12` }}
          >
            {note.subject}
          </span>
          <span className="note-file-type">
            <FiFileText size={11} /> {note.fileType?.toUpperCase() || 'PDF'}
          </span>
        </div>

        {/* Title */}
        <h3 className="note-title">{note.title}</h3>

        {/* Topic */}
        <p className="note-topic">📌 {note.topic}</p>

        {/* Description */}
        {note.description && (
          <p className="note-description">{note.description}</p>
        )}

        {/* Tags */}
        {note.tags?.length > 0 && (
          <div className="note-tags">
            {note.tags.slice(0, 3).map(tag => (
              <span key={tag} className="note-tag">#{tag}</span>
            ))}
          </div>
        )}

        {/* Author */}
        <div className="note-author">
          <div className="avatar avatar-sm">{note.uploadedBy?.name?.charAt(0) || 'U'}</div>
          <span>{note.uploadedBy?.name || 'Unknown'}</span>
          {note.uploadedBy?.role === 'admin' && <span className="admin-badge">Admin</span>}
        </div>
      </Link>

      {/* Footer Actions */}
      <div className="note-card-footer">
        <div className="note-stats">
          <span className="stat">
            <FiEye size={13} /> {note.views || 0}
          </span>
          <span className="stat">
            <FiMessageCircle size={13} /> {note.commentsCount || 0}
          </span>
          {note.fileSize && <span className="stat">{formatSize(note.fileSize)}</span>}
        </div>

        <div className="note-actions">
          <button
            className={`action-btn ${liked ? 'liked' : ''}`}
            onClick={handleLike}
            title={liked ? 'Unlike' : 'Like'}
          >
            <FiHeart size={13} fill={liked ? 'currentColor' : 'none'} />
            <span>{likesCount}</span>
          </button>
          <button
            className={`action-btn ${saved ? 'saved' : ''}`}
            onClick={handleSave}
            title={saved ? 'Unsave' : 'Save'}
          >
            <FiBookmark size={13} fill={saved ? 'currentColor' : 'none'} />
          </button>
          <a
            href={`http://localhost:5000${note.fileUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="action-btn"
            onClick={e => e.stopPropagation()}
            title="Download"
          >
            <FiDownload size={13} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default NoteCard;
