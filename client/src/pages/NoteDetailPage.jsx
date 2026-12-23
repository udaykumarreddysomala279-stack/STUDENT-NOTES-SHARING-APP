import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiHeart, FiBookmark, FiDownload, FiEye, FiMessageCircle,
  FiArrowLeft, FiSend, FiTrash2, FiFileText, FiUser, FiCalendar, FiTag
} from 'react-icons/fi';
import { notesAPI, interactionsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './NoteDetailPage.css';

const subjectColors = {
  'Mathematics': '#d97706', 'Computer Science': '#1d4ed8', 'Physics': '#7c3aed',
  'Chemistry': '#15803d', 'Biology': '#059669', 'History': '#92400e',
  'Economics': '#c2410c', 'Literature': '#be185d', 'Data Science': '#0369a1', 'Engineering': '#4338ca',
};

const NoteDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [note, setNote] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [noteRes, commentsRes] = await Promise.all([
          notesAPI.getById(id),
          interactionsAPI.getComments(id)
        ]);
        setNote(noteRes.data.data);
        setLiked(noteRes.data.data.isLiked || false);
        setSaved(noteRes.data.data.isSaved || false);
        setLikesCount(noteRes.data.data.likesCount || 0);
        setComments(commentsRes.data.data);
      } catch {
        toast.error('Note not found');
        navigate('/notes');
      }
      setLoading(false);
    };
    fetchData();
  }, [id]);

  const handleLike = async () => {
    if (!isAuthenticated) return toast.error('Please sign in to like');
    setActionLoading(true);
    try {
      if (liked) {
        await interactionsAPI.unlike(id);
        setLiked(false);
        setLikesCount(p => Math.max(0, p - 1));
      } else {
        await interactionsAPI.like(id);
        setLiked(true);
        setLikesCount(p => p + 1);
      }
    } catch { toast.error('Action failed'); }
    setActionLoading(false);
  };

  const handleSave = async () => {
    if (!isAuthenticated) return toast.error('Please sign in to save');
    setActionLoading(true);
    try {
      if (saved) {
        await interactionsAPI.unsave(id);
        setSaved(false);
        toast.success('Removed from saved');
      } else {
        await interactionsAPI.save(id);
        setSaved(true);
        toast.success('Note saved! ✨');
      }
    } catch { toast.error('Action failed'); }
    setActionLoading(false);
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitting(true);
    try {
      const { data } = await interactionsAPI.addComment(id, { commentText });
      setComments(prev => [data.data, ...prev]);
      setCommentText('');
      toast.success('Comment added!');
    } catch { toast.error('Failed to add comment'); }
    setSubmitting(false);
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await interactionsAPI.deleteComment(commentId);
      setComments(prev => prev.filter(c => c._id !== commentId));
      toast.success('Comment deleted');
    } catch { toast.error('Failed to delete comment'); }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this note? This cannot be undone.')) return;
    try {
      await notesAPI.delete(id);
      toast.success('Note deleted');
      navigate('/dashboard');
    } catch { toast.error('Failed to delete note'); }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  if (loading) return (
    <div style={{ paddingTop: '72px' }} className="loading-container">
      <div className="spinner" />
      <p>Loading note...</p>
    </div>
  );

  if (!note) return null;
  const isOwner = user && note.uploadedBy?._id === user._id;
  const accentColor = subjectColors[note.subject] || '#d97706';

  return (
    <div className="note-detail-page">
      <div className="note-detail-container">
        {/* Main Column */}
        <div>
          <button className="back-btn" onClick={() => navigate(-1)}>
            <FiArrowLeft size={14} /> Back
          </button>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Note Header Card */}
            <div className="note-detail-card">
              <div className="note-detail-top-strip" style={{ background: accentColor }} />
              <div className="note-detail-body">
                {/* Badges + Delete row */}
                <div className="note-detail-actions-header">
                  <div className="note-detail-badges">
                    <span className="badge badge-amber">{note.subject}</span>
                    <span className="badge badge-ink">{note.topic}</span>
                    <span className="badge badge-green">
                      <FiFileText size={10} /> {note.fileType?.toUpperCase()}
                    </span>
                  </div>
                  {(isOwner || isAdmin) && (
                    <button className="btn btn-danger btn-sm" onClick={handleDelete}>
                      <FiTrash2 size={13} /> Delete
                    </button>
                  )}
                </div>

                <h1 className="note-detail-title">{note.title}</h1>

                {note.description && (
                  <p className="note-detail-desc">{note.description}</p>
                )}

                {note.tags?.length > 0 && (
                  <div className="note-tags-wrap">
                    <FiTag size={13} />
                    {note.tags.map(tag => (
                      <span key={tag} className="note-tag">#{tag}</span>
                    ))}
                  </div>
                )}

                {/* Meta */}
                <div className="note-meta-grid">
                  <div className="meta-item">
                    <FiUser size={13} />
                    <span>By <strong>{note.uploadedBy?.name}</strong></span>
                  </div>
                  <div className="meta-item">
                    <FiCalendar size={13} />
                    <span>{formatDate(note.createdAt)}</span>
                  </div>
                  <div className="meta-item">
                    <FiEye size={13} />
                    <span>{note.views} views</span>
                  </div>
                  <div className="meta-item">
                    <FiMessageCircle size={13} />
                    <span>{comments.length} comments</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="note-actions-row">
                  <button
                    className={`action-btn-large ${liked ? 'active-like' : ''}`}
                    onClick={handleLike}
                    disabled={actionLoading}
                  >
                    <FiHeart fill={liked ? 'currentColor' : 'none'} size={15} />
                    {liked ? 'Liked' : 'Like'} · {likesCount}
                  </button>
                  <button
                    className={`action-btn-large ${saved ? 'active-save' : ''}`}
                    onClick={handleSave}
                    disabled={actionLoading}
                  >
                    <FiBookmark fill={saved ? 'currentColor' : 'none'} size={15} />
                    {saved ? 'Saved' : 'Save'}
                  </button>
                  <a
                    href={`http://localhost:5000${note.fileUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn-large download"
                  >
                    <FiDownload size={15} /> Download
                  </a>
                </div>
              </div>
            </div>

            {/* Comments */}
            <div className="comments-section">
              <div className="comments-header">
                <FiMessageCircle size={16} color="var(--ink-muted)" />
                <h2>Comments ({comments.length})</h2>
              </div>
              <div className="comments-body">
                {isAuthenticated ? (
                  <form className="comment-form" onSubmit={handleComment}>
                    <div className="avatar avatar-md">{user?.name?.charAt(0)}</div>
                    <div className="comment-input-side">
                      <textarea
                        className="form-textarea"
                        placeholder="Share your thoughts or ask a question..."
                        value={commentText}
                        onChange={e => setCommentText(e.target.value)}
                        rows={2}
                        id="comment-input"
                      />
                      <div className="comment-submit-row">
                        <button
                          type="submit"
                          className="btn btn-primary btn-sm"
                          disabled={submitting || !commentText.trim()}
                        >
                          <FiSend size={13} /> {submitting ? 'Posting...' : 'Post Comment'}
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <div className="login-prompt">
                    <Link to="/login" className="btn btn-primary btn-sm">Sign in to comment</Link>
                  </div>
                )}

                <div className="comments-list">
                  {comments.length === 0 ? (
                    <div className="empty-state" style={{ padding: '2rem' }}>
                      <div className="empty-icon" style={{ fontSize: '2rem' }}>💬</div>
                      <p>No comments yet. Be the first to start a discussion!</p>
                    </div>
                  ) : (
                    comments.map(comment => (
                      <motion.div
                        key={comment._id}
                        className="comment-item"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className="avatar avatar-sm">{comment.userId?.name?.charAt(0)}</div>
                        <div className="comment-content">
                          <div className="comment-header">
                            <strong>{comment.userId?.name}</strong>
                            {comment.userId?.role === 'admin' && <span className="badge badge-amber">Admin</span>}
                            <span className="comment-time">{new Date(comment.createdAt).toLocaleDateString()}</span>
                          </div>
                          <p className="comment-text">{comment.commentText}</p>
                        </div>
                        {(user?._id === comment.userId?._id || isAdmin) && (
                          <button
                            className="delete-comment-btn"
                            onClick={() => handleDeleteComment(comment._id)}
                            title="Delete comment"
                          >
                            <FiTrash2 size={13} />
                          </button>
                        )}
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <motion.div
          className="detail-sidebar"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Uploader */}
          <div className="sidebar-card">
            <h3>About the Uploader</h3>
            <div className="uploader-info">
              <div className="avatar avatar-lg">{note.uploadedBy?.name?.charAt(0)}</div>
              <div>
                <strong>{note.uploadedBy?.name}</strong>
                <p>{note.uploadedBy?.bio || 'Passionate student'}</p>
                <span className={`badge ${note.uploadedBy?.role === 'admin' ? 'badge-amber' : 'badge-green'}`}>
                  {note.uploadedBy?.role}
                </span>
              </div>
            </div>
          </div>

          {/* Note Stats */}
          <div className="sidebar-card">
            <h3>Note Stats</h3>
            <div className="stats-list">
              <div className="stat-row"><span>❤️ Likes</span><strong>{likesCount}</strong></div>
              <div className="stat-row"><span>💬 Comments</span><strong>{comments.length}</strong></div>
              <div className="stat-row"><span>🔖 Saves</span><strong>{note.savesCount || 0}</strong></div>
              <div className="stat-row"><span>👁️ Views</span><strong>{note.views}</strong></div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NoteDetailPage;
