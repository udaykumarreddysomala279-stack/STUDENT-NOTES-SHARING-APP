import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiX, FiChevronLeft, FiChevronRight, FiFilter } from 'react-icons/fi';
import { notesAPI } from '../services/api';
import NoteCard from '../components/NoteCard';
import './NotesPage.css';

const SUBJECTS = ['Mathematics', 'Computer Science', 'Physics', 'Chemistry', 'Biology', 'History', 'Economics', 'Literature', 'Data Science', 'Engineering'];

const SUBJECT_COLORS = {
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

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'popular', label: 'Most Liked' },
  { value: 'trending', label: 'Most Viewed' },
];

const NotesPage = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [subject, setSubject] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12, sort };
      if (debouncedSearch) params.search = debouncedSearch;
      if (subject) params.subject = subject;
      const { data } = await notesAPI.getAll(params);
      setNotes(data.data);
      setPagination(data.pagination);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
    }
    setLoading(false);
  }, [page, debouncedSearch, subject, sort]);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);
  useEffect(() => { setPage(1); }, [debouncedSearch, subject, sort]);

  const clearFilters = () => { setSearch(''); setSubject(''); setSort('newest'); setPage(1); };
  const hasFilters = search || subject || sort !== 'newest';

  return (
    <div className="notes-page">
      <div className="notes-page-container">
        {/* ── Sidebar Filters (desktop) ── */}
        <aside className="filters-sidebar">
          <div className="filters-title">
            <FiFilter size={16} /> Filters
          </div>

          <div className="filter-group">
            <span className="filter-label">Sort By</span>
            {SORT_OPTIONS.map(o => (
              <button
                key={o.value}
                className={`subject-btn ${sort === o.value ? 'active' : ''}`}
                onClick={() => setSort(o.value)}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <span className="filter-label">Subject</span>
            <div className="subject-list">
              <button
                className={`subject-btn ${!subject ? 'active' : ''}`}
                onClick={() => setSubject('')}
              >
                <span className="subject-dot" style={{ background: 'var(--ink-faint)' }} />
                All Subjects
              </button>
              {SUBJECTS.map(s => (
                <button
                  key={s}
                  className={`subject-btn ${subject === s ? 'active' : ''}`}
                  onClick={() => setSubject(subject === s ? '' : s)}
                >
                  <span className="subject-dot" style={{ background: SUBJECT_COLORS[s] || 'var(--amber)' }} />
                  {s}
                </button>
              ))}
            </div>
          </div>

          {hasFilters && (
            <button className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={clearFilters}>
              <FiX /> Clear All
            </button>
          )}
        </aside>

        {/* ── Main Content ── */}
        <div className="notes-main">
          {/* Header */}
          <motion.div
            className="notes-header"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div>
              <h1>Browse Notes</h1>
              <span className="notes-count">
                {pagination.total > 0 ? `${pagination.total} notes available` : 'No notes found'}
              </span>
            </div>
          </motion.div>

          {/* Search */}
          <motion.div
            className="search-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <FiSearch className="search-icon-pos" size={16} />
            <input
              type="text"
              className="search-input-field"
              placeholder="Search notes by title, subject, topic, tags..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              id="notes-search"
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')}><FiX size={14} /></button>
            )}
          </motion.div>

          {/* Sort pills (desktop) + subject chips (mobile) */}
          <div className="sort-bar">
            <span className="sort-label">Sort:</span>
            {SORT_OPTIONS.map(o => (
              <button
                key={o.value}
                className={`sort-btn ${sort === o.value ? 'active' : ''}`}
                onClick={() => setSort(o.value)}
              >
                {o.label}
              </button>
            ))}
            {hasFilters && (
              <button className="btn btn-secondary btn-sm" onClick={clearFilters} style={{ marginLeft: 'auto' }}>
                <FiX /> Clear
              </button>
            )}
          </div>

          {/* Subject chips mobile */}
          <div className="subject-chips-mobile">
            <button className={`subject-chip ${!subject ? 'active' : ''}`} onClick={() => setSubject('')}>All</button>
            {SUBJECTS.map(s => (
              <button
                key={s}
                className={`subject-chip ${subject === s ? 'active' : ''}`}
                onClick={() => setSubject(subject === s ? '' : s)}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Notes Grid */}
          {loading ? (
            <div className="loading-container">
              <div className="spinner" />
              <p>Loading notes...</p>
            </div>
          ) : notes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No notes found</h3>
              <p>Try adjusting your search or filters</p>
              {hasFilters && (
                <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={clearFilters}>
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <motion.div
              className="notes-grid stagger-children"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              {notes.map(note => (
                <motion.div
                  key={note._id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <NoteCard note={note} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="pagination">
              <button
                className="page-btn"
                onClick={() => setPage(p => p - 1)}
                disabled={page === 1}
              >
                <FiChevronLeft />
              </button>
              {Array.from({ length: Math.min(pagination.pages, 7) }, (_, i) => {
                const p = i + 1;
                return (
                  <button
                    key={p}
                    className={`page-btn ${p === page ? 'active' : ''}`}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                );
              })}
              <button
                className="page-btn"
                onClick={() => setPage(p => p + 1)}
                disabled={page === pagination.pages}
              >
                <FiChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesPage;
