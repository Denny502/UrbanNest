import React, { useMemo, useRef, useState } from 'react'
import AgentHeader from '../components/AgentHeader.jsx'
import { deleteProperty, getProperties, upsertProperty } from '../utils/storage.js'
import { validateProperty } from '../utils/validation.js'

function PropertyRow({ property, onEdit, onDelete }) {
  return (
    <tr>
      <td>{property.title}</td>
      <td>{property.location}</td>
      <td>{property.bedrooms}</td>
      <td>${Number(property.price).toLocaleString()}</td>
      <td>
        <span className={`status ${property.status || 'listed'}`}>{property.status || 'listed'}</span>
      </td>
      <td className="actions">
        <button className="link-button" onClick={() => onEdit(property)}>Edit</button>
        <button className="link-button danger" onClick={() => onDelete(property.id)}>Delete</button>
      </td>
    </tr>
  )
}

export default function AgentDashboard() {
  const [tab, setTab] = useState('list')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title: '', description: '', price: '', location: '', bedrooms: '', status: 'listed', image: '' })
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [preview, setPreview] = useState('')
  const fileRef = useRef()

  const properties = getProperties()

  const stats = useMemo(() => {
    const count = properties.length
    const totalValue = properties.reduce((sum, p) => sum + Number(p.price || 0), 0)
    return { count, totalValue }
  }, [properties])

  const startAdd = () => {
    setEditing(null)
    setForm({ title: '', description: '', price: '', location: '', bedrooms: '', status: 'listed', image: '' })
    setPreview('')
    setTouched({})
    setErrors({})
    setTab('add')
  }

  const startEdit = (p) => {
    setEditing(p)
    setForm({ ...p })
    setPreview(p.image || '')
    setTouched({})
    setErrors({})
    setTab('add')
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setForm(f => ({ ...f, image: String(ev.target?.result || '') }))
      setPreview(String(ev.target?.result || ''))
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validateProperty(form)
    setErrors(nextErrors)
    setTouched({ title: true, description: true, price: true, location: true, bedrooms: true })
    if (Object.keys(nextErrors).length) return
    const payload = {
      ...form,
      id: editing?.id || crypto.randomUUID(),
      price: Number(form.price),
      bedrooms: Number(form.bedrooms),
      createdAt: editing?.createdAt || Date.now()
    }
    upsertProperty(payload)
    setTab('list')
  }

  const handleDelete = (id) => {
    if (confirm('Delete this property?')) {
      deleteProperty(id)
    }
  }

  return (
    <div className="dashboard-page">
      <AgentHeader />
      <section className="section">
        <div className="container">
          <div className="dashboard-top">
            <div className="stats">
              <div className="stat"><span className="label">Properties</span><span className="value">{stats.count}</span></div>
              <div className="stat"><span className="label">Total Value</span><span className="value">${stats.totalValue.toLocaleString()}</span></div>
            </div>
            <div className="tabs">
              <button className={tab === 'list' ? 'tab active' : 'tab'} onClick={() => setTab('list')}>My Properties</button>
              <button className={tab === 'add' ? 'tab active' : 'tab'} onClick={startAdd}>{editing ? 'Edit Property' : 'Add Property'}</button>
            </div>
          </div>

          {tab === 'list' ? (
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Location</th>
                    <th>Bedrooms</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map(p => (
                    <PropertyRow key={p.id} property={p} onEdit={startEdit} onDelete={handleDelete} />
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <form className="property-form" onSubmit={handleSubmit} noValidate>
              <div className="grid-2">
                <div className="form-field">
                  <label htmlFor="title">Title</label>
                  <input id="title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} onBlur={() => setTouched(t => ({ ...t, title: true }))} />
                  {touched.title && errors.title ? <p className="field-error">{errors.title}</p> : null}
                </div>
                <div className="form-field">
                  <label htmlFor="location">Location</label>
                  <input id="location" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} onBlur={() => setTouched(t => ({ ...t, location: true }))} />
                  {touched.location && errors.location ? <p className="field-error">{errors.location}</p> : null}
                </div>
                <div className="form-field">
                  <label htmlFor="bedrooms">Bedrooms</label>
                  <input id="bedrooms" type="number" value={form.bedrooms} onChange={e => setForm(f => ({ ...f, bedrooms: e.target.value }))} onBlur={() => setTouched(t => ({ ...t, bedrooms: true }))} />
                  {touched.bedrooms && errors.bedrooms ? <p className="field-error">{errors.bedrooms}</p> : null}
                </div>
                <div className="form-field">
                  <label htmlFor="price">Price</label>
                  <input id="price" type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} onBlur={() => setTouched(t => ({ ...t, price: true }))} />
                  {touched.price && errors.price ? <p className="field-error">{errors.price}</p> : null}
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="description">Description</label>
                <textarea id="description" rows={5} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} onBlur={() => setTouched(t => ({ ...t, description: true }))} />
                {touched.description && errors.description ? <p className="field-error">{errors.description}</p> : null}
              </div>
              <div className="grid-2">
                <div className="form-field">
                  <label htmlFor="status">Status</label>
                  <select id="status" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                    <option value="listed">Listed</option>
                    <option value="pending">Pending</option>
                    <option value="rented">Rented</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="image">Image</label>
                  <input id="image" type="file" accept="image/*" ref={fileRef} onChange={handleImageChange} />
                  {preview ? <img className="preview" src={preview} alt="Preview" /> : <div className="preview placeholder" />}
                </div>
              </div>
              <div className="form-actions">
                <button className="button primary" type="submit">{editing ? 'Save Changes' : 'Add Property'}</button>
                <button className="button" type="button" onClick={() => setTab('list')}>Cancel</button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}

