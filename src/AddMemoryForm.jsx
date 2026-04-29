import { useState } from 'react'

export default function AddMemoryForm({ onAdd, onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    note: '',
    isMilestone: false,
  })
  
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title || !formData.date || !formData.note) return
    
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const radius = 8 + Math.random() * 7
    
    const position = [
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta),
      radius * Math.cos(phi) - 5,
    ]
    
    onAdd({ ...formData, position })
    onClose()
  }
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">✨ Add New Memory</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="form-input"
              placeholder="e.g., Our First Date"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Your Note</label>
            <textarea
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              rows={3}
              className="form-textarea"
              placeholder="Write something sweet..."
            />
          </div>
          
          <div className="checkbox-group">
            <input
              type="checkbox"
              id="milestone"
              checked={formData.isMilestone}
              onChange={(e) => setFormData({ ...formData, isMilestone: e.target.checked })}
            />
            <label htmlFor="milestone">Mark as milestone (golden star)</label>
          </div>
          
          <div className="form-buttons">
            <button type="button" onClick={onClose} className="btn-cancel">Cancel</button>
            <button type="submit" className="btn-submit">Add Star ✨</button>
          </div>
        </form>
      </div>
    </div>
  )
}
