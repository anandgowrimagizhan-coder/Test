import { useState, useEffect } from 'react';
import './SettingsModal.css';

const defaultSettings = {
  sheetName: 'Sheet1',
  preserveFormatting: true,
  includeHeaders: true,
  rowSpacing: 1,
  columnSpacing: 1,
  includeTables: true,
  includeImages: false,
  includeText: true
};

const SettingsModal = ({ isOpen, onClose, onSave, initialSettings }) => {
  const [settings, setSettings] = useState(initialSettings || defaultSettings);

  useEffect(() => {
    if (initialSettings) {
      setSettings(initialSettings);
    }
  }, [initialSettings]);

  if (!isOpen) return null;

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(settings);
    onClose();
  };

  const handleReset = () => {
    setSettings(defaultSettings);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Conversion Settings</h2>
          <button className="modal-close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="settings-section">
            <h3>General Settings</h3>
            
            <div className="form-group">
              <label htmlFor="sheetName">Sheet Name</label>
              <input
                id="sheetName"
                type="text"
                value={settings.sheetName}
                onChange={(e) => handleChange('sheetName', e.target.value)}
                placeholder="Enter sheet name"
              />
            </div>
          </div>

          <div className="settings-section">
            <h3>Formatting Options</h3>
            
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={settings.preserveFormatting}
                  onChange={(e) => handleChange('preserveFormatting', e.target.checked)}
                />
                <span>Preserve original formatting</span>
              </label>
              <p className="help-text">Maintain fonts, colors, and styles from PDF</p>
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={settings.includeHeaders}
                  onChange={(e) => handleChange('includeHeaders', e.target.checked)}
                />
                <span>Include table headers</span>
              </label>
              <p className="help-text">Automatically detect and format table headers</p>
            </div>
          </div>

          <div className="settings-section">
            <h3>Content Selection</h3>
            
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={settings.includeTables}
                  onChange={(e) => handleChange('includeTables', e.target.checked)}
                />
                <span>Include tables</span>
              </label>
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={settings.includeImages}
                  onChange={(e) => handleChange('includeImages', e.target.checked)}
                />
                <span>Include images</span>
              </label>
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={settings.includeText}
                  onChange={(e) => handleChange('includeText', e.target.checked)}
                />
                <span>Include text content</span>
              </label>
            </div>
          </div>

          <div className="settings-section">
            <h3>Spacing</h3>
            
            <div className="spacing-group">
              <div className="form-group">
                <label htmlFor="rowSpacing">Row Spacing</label>
                <input
                  id="rowSpacing"
                  type="number"
                  min="0"
                  max="10"
                  value={settings.rowSpacing}
                  onChange={(e) => handleChange('rowSpacing', parseInt(e.target.value))}
                />
              </div>

              <div className="form-group">
                <label htmlFor="columnSpacing">Column Spacing</label>
                <input
                  id="columnSpacing"
                  type="number"
                  min="0"
                  max="10"
                  value={settings.columnSpacing}
                  onChange={(e) => handleChange('columnSpacing', parseInt(e.target.value))}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={handleReset}>
            Reset to Default
          </button>
          <div className="footer-actions">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSave}>
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
export { defaultSettings };
