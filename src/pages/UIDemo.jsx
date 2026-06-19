import React, { useState } from 'react';
import { Button, Input, Modal, Toast, Loader } from '../components/ui';
import '../pages/Pages.css';

export default function UIDemo() {
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSize, setModalSize] = useState('md');

  // Input states
  const [inputText, setInputText] = useState('');
  const [inputError, setInputError] = useState('');
  const [inputEmail, setInputEmail] = useState('');

  // Toast states
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('info');

  const triggerToast = (msg, type) => {
    setToastMsg('');
    // Slight delay to re-trigger transition animation
    setTimeout(() => {
      setToastMsg(msg);
      setToastType(type);
    }, 50);
  };

  const handleModalSubmit = () => {
    setIsModalOpen(false);
    triggerToast('Modal settings saved successfully!', 'success');
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">UI Component Library</h1>
        <p className="page-subtitle">Custom-built atomic components designed for KhetiDwar with Dark & Light theme compatibility.</p>
      </div>

      <div className="ui-demo-grid">
        {/* BUTTONS DEMO */}
        <section className="dashboard-panel ui-demo-panel">
          <h2>1. Button Component</h2>
          <p className="panel-desc">Supports primary, secondary, and danger style variants across three sizing profiles.</p>
          
          <div className="demo-section-row">
            <h4>Style Variants</h4>
            <div className="demo-items-flex">
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary Option</Button>
              <Button variant="danger">Danger Warning</Button>
            </div>
          </div>

          <div className="demo-section-row">
            <h4>Sizes</h4>
            <div className="demo-items-flex align-bottom">
              <Button variant="primary" size="sm">Small (sm)</Button>
              <Button variant="primary" size="md">Medium (md)</Button>
              <Button variant="primary" size="lg">Large (lg)</Button>
            </div>
          </div>

          <div className="demo-section-row">
            <h4>Interactivity & Loading States</h4>
            <div className="demo-items-flex">
              <Button variant="primary" isLoading={true}>Loading</Button>
              <Button variant="secondary" disabled={true}>Disabled</Button>
            </div>
          </div>
        </section>

        {/* INPUTS DEMO */}
        <section className="dashboard-panel ui-demo-panel">
          <h2>2. Input Component</h2>
          <p className="panel-desc">Supports custom labels, required asterisks, helper instructions, and validation error messages.</p>
          
          <div className="form-grid">
            <Input 
              id="normal-input"
              label="Standard Text Input"
              placeholder="Enter crop seed name..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              helperText="Tip: Type 'Wheat' or 'Paddy'"
            />

            <Input 
              id="error-input"
              label="Email Address Input (With Validation)"
              type="email"
              placeholder="farmer@khetidwar.gov.in"
              value={inputEmail}
              onChange={(e) => {
                const val = e.target.value;
                setInputEmail(val);
                if (val && !val.includes('@')) {
                  setInputError('Please enter a valid email address containing @');
                } else {
                  setInputError('');
                }
              }}
              error={inputError}
              required={true}
            />

            <Input 
              id="disabled-input"
              label="Disabled Parameter Input"
              placeholder="System lock value..."
              disabled={true}
            />
          </div>
        </section>

        {/* LOADER DEMO */}
        <section className="dashboard-panel ui-demo-panel">
          <h2>3. Loader Component</h2>
          <p className="panel-desc">Visual progress feedback spinners. Supports customized sizes and descriptive subtitle text.</p>
          
          <div className="demo-section-row">
            <div className="demo-loaders-row">
              <div className="loader-demo-box">
                <Loader size="sm" />
                <span>Small (sm)</span>
              </div>
              <div className="loader-demo-box">
                <Loader size="md" label="Analysing soil..." />
                <span>Medium (md)</span>
              </div>
              <div className="loader-demo-box">
                <Loader size="lg" color="#f59e0b" label="Scanning leaf grid..." />
                <span>Large (lg)</span>
              </div>
            </div>
          </div>
        </section>

        {/* MODAL DEMO */}
        <section className="dashboard-panel ui-demo-panel">
          <h2>4. Modal Component</h2>
          <p className="panel-desc">Overlay popup modal. Fully blocks body scrolling and overlay propagation.</p>
          
          <div className="demo-items-flex">
            <Button variant="secondary" onClick={() => { setModalSize('sm'); setIsModalOpen(true); }}>
              Open Small Modal
            </Button>
            <Button variant="primary" onClick={() => { setModalSize('md'); setIsModalOpen(true); }}>
              Open Medium Modal
            </Button>
            <Button variant="danger" onClick={() => { setModalSize('lg'); setIsModalOpen(true); }}>
              Open Large Modal
            </Button>
          </div>

          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title={`Mock settings config (${modalSize.toUpperCase()})`}
            size={modalSize}
            footer={
              <>
                <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                <Button variant="primary" onClick={handleModalSubmit}>Save Settings</Button>
              </>
            }
          >
            <div className="modal-inner-demo">
              <p>Configure details for your land plot to tailor the crop AI scanner parameters.</p>
              <form className="form-grid" onSubmit={(e) => e.preventDefault()}>
                <Input id="modal-plot-id" label="Plot ID / Khata Number" placeholder="e.g. 560/B" />
                <Input id="modal-plot-area" label="Land Area (in Acres)" placeholder="e.g. 2.5" />
              </form>
            </div>
          </Modal>
        </section>

        {/* TOAST DEMO */}
        <section className="dashboard-panel ui-demo-panel">
          <h2>5. Toast Notification</h2>
          <p className="panel-desc">Dynamic alert notifications. Slides up from the bottom-right and auto-closes after 4 seconds.</p>
          
          <div className="demo-items-flex flex-wrap">
            <Button variant="primary" onClick={() => triggerToast('Successfully matched crop NPK levels!', 'success')}>
              Trigger Success Toast
            </Button>
            <Button variant="secondary" onClick={() => triggerToast('System updates are available.', 'info')}>
              Trigger Info Toast
            </Button>
            <Button variant="danger" onClick={() => triggerToast('Late Blight hazard warning in district!', 'error')}>
              Trigger Error Toast
            </Button>
            <Button variant="secondary" style={{ borderColor: '#f59e0b', color: '#f59e0b' }} onClick={() => triggerToast('Soil nitrogen level is lower than threshold.', 'warning')}>
              Trigger Warning Toast
            </Button>
          </div>
        </section>
      </div>

      {/* RENDER ACTIVE TOAST */}
      {toastMsg && (
        <Toast 
          message={toastMsg} 
          type={toastType} 
          onClose={() => setToastMsg('')} 
        />
      )}
    </div>
  );
}
