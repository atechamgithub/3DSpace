import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Upload, Box, Play } from 'lucide-react';

const Dashboard = () => {
  const [models, setModels] = useState([]);
  const [uploading, setUploading] = useState(false);

  const fetchModels = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/models', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setModels(res.data);
    } catch (err) {
      console.error('Error fetching models', err);
    }
  };

  useEffect(() => {
    fetchModels();
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('modelFile', file);
    formData.append('name', file.name.replace(/\.[^/.]+$/, ""));

    setUploading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/models/upload', formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      fetchModels();
    } catch (err) {
      console.error('Upload failed', err);
      alert('Upload failed. Please make sure you upload a .glb or .gltf file.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Your 3D Workspace</h2>
      </div>

      <div className="upload-section">
        <Upload size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
        <h3>Upload New Model</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', marginTop: '0.5rem' }}>
          Supported formats: .glb, .gltf
        </p>
        <label className="upload-label">
          {uploading ? 'Uploading...' : 'Choose File'}
          <input 
            type="file" 
            className="file-input" 
            accept=".glb,.gltf" 
            onChange={handleFileUpload} 
            disabled={uploading}
          />
        </label>
      </div>

      <h3 style={{ marginBottom: '1.5rem' }}>Your Models</h3>
      
      {models.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px' }}>
          <Box size={48} color="#334155" style={{ marginBottom: '1rem' }} />
          <p style={{ color: 'var(--text-secondary)' }}>No models uploaded yet. Upload your first 3D object above!</p>
        </div>
      ) : (
        <div className="models-grid">
          {models.map(model => (
            <div key={model._id} className="model-card">
              <div className="model-card-content">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Box size={20} color="var(--primary-color)" />
                  <h3 style={{ margin: 0, fontSize: '1.1rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {model.name}
                  </h3>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Uploaded: {new Date(model.createdAt).toLocaleDateString()}
                </p>
                <Link to={`/view/${model._id}`} state={{ model }} className="btn btn-primary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                  <Play size={16} /> View & Interact
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
