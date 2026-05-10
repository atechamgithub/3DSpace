import React, { Suspense, useRef, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF } from '@react-three/drei';
import axios from 'axios';
import { ArrowLeft, Save } from 'lucide-react';

const Model = ({ url }) => {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
};

const CameraController = ({ cameraState, onCameraChange }) => {
  const { camera } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    if (cameraState && cameraState.position) {
      camera.position.set(cameraState.position.x, cameraState.position.y, cameraState.position.z);
    }
  }, [camera, cameraState]);

  const handleChange = () => {
    if (controlsRef.current) {
      onCameraChange({
        position: { x: camera.position.x, y: camera.position.y, z: camera.position.z },
        rotation: { x: camera.rotation.x, y: camera.rotation.y, z: camera.rotation.z }
      });
    }
  };

  return <OrbitControls ref={controlsRef} onChange={handleChange} makeDefault />;
};

const ModelViewer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { model } = location.state || {};
  const [cameraState, setCameraState] = useState(model?.cameraState);
  const [currentCameraState, setCurrentCameraState] = useState(model?.cameraState);
  const [saving, setSaving] = useState(false);

  if (!model) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Model not found</h2>
        <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Dashboard</button>
      </div>
    );
  }

  const fileUrl = `http://localhost:5000/${model.filePath.replace(/\\/g, '/')}`;

  const saveCameraState = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/models/${model._id}/camera`, currentCameraState, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Camera state saved successfully!');
    } catch (err) {
      console.error('Failed to save camera state', err);
      alert('Failed to save camera state');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="viewer-wrapper">
      <button onClick={() => navigate('/')} className="btn btn-secondary back-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <ArrowLeft size={16} /> Back
      </button>

      <div className="viewer-overlay">
        <h2>{model.name}</h2>
        <p>Use mouse to rotate, pan, and zoom.</p>
      </div>

      <div className="controls-overlay">
        <button 
          onClick={saveCameraState} 
          className="btn btn-primary" 
          disabled={saving}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)' }}
        >
          <Save size={16} /> {saving ? 'Saving...' : 'Save Viewpoint'}
        </button>
      </div>

      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 50 }}>
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.5}>
            <Model url={fileUrl} />
          </Stage>
        </Suspense>
        <CameraController cameraState={cameraState} onCameraChange={setCurrentCameraState} />
      </Canvas>
    </div>
  );
};

export default ModelViewer;
