export default function MemoryModal({ memory, onClose }) {
  if (!memory) return null
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content memory-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '0.5rem' }}>✨</div>
        <h2>{memory.title}</h2>
        <p className="memory-date">{memory.date}</p>
        
        <div className="memory-note">
          {memory.note}
        </div>
        
        {memory.isMilestone && (
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span className="milestone-badge">⭐ Milestone Memory</span>
          </div>
        )}
        
        <button
          onClick={onClose}
          className="btn-submit"
          style={{ width: '100%' }}
        >
          Close
        </button>
      </div>
    </div>
  )
}
