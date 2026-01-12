import { useState } from 'react';
import FileUpload from './components/FileUpload';
import FilePreview from './components/FilePreview';
import SettingsModal from './components/SettingsModal';
import ConversionStatus from './components/ConversionStatus';
import ConversionHistory from './components/ConversionHistory';
import { defaultSettings } from './components/SettingsModal';
import { useConversionHistory } from './hooks/useConversionHistory';
import { convertPdfToXlsx } from './utils/mockApi';
import './App.css';

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [settings, setSettings] = useState(defaultSettings);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [conversionStatus, setConversionStatus] = useState(null);
  const [convertedFile, setConvertedFile] = useState(null);
  const { history, addToHistory, clearHistory } = useConversionHistory();

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setConversionStatus(null);
    setConvertedFile(null);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setConversionStatus(null);
    setConvertedFile(null);
  };

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
  };

  const handleConvert = async () => {
    if (!selectedFile) return;

    setConversionStatus('converting');

    try {
      const result = await convertPdfToXlsx(selectedFile, settings);
      setConversionStatus('success');
      setConvertedFile(result);

      const conversionRecord = {
        id: `conversion-${Date.now()}`,
        originalFileName: selectedFile.name,
        convertedFileName: result.fileName,
        timestamp: result.timestamp,
        fileSize: selectedFile.size,
        settings: settings,
        downloadUrl: result.downloadUrl
      };

      addToHistory(conversionRecord);
    } catch (error) {
      setConversionStatus('error');
      console.error('Conversion error:', error);
    }
  };

  const handleDownload = () => {
    if (convertedFile && convertedFile.downloadUrl) {
      const link = document.createElement('a');
      link.href = convertedFile.downloadUrl;
      link.download = convertedFile.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleConvertAnother = () => {
    setSelectedFile(null);
    setConversionStatus(null);
    setConvertedFile(null);
  };

  const handleReconvert = (historyItem) => {
    console.log('Reconvert with settings:', historyItem.settings);
    setSettings(historyItem.settings);
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all conversion history?')) {
      clearHistory();
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>PDF to XLSX Converter</h1>
          <p>Convert your PDF files to Excel spreadsheets with ease</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="converter-section">
            {!selectedFile && !conversionStatus && (
              <FileUpload onFileSelect={handleFileSelect} />
            )}

            {selectedFile && !conversionStatus && (
              <>
                <FilePreview file={selectedFile} onRemove={handleRemoveFile} />

                <div className="action-panel">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setIsSettingsOpen(true)}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 1v6m0 6v6" />
                      <path d="m4.93 4.93 4.24 4.24m5.66 5.66 4.24 4.24" />
                      <path d="M1 12h6m6 0h6" />
                      <path d="m4.93 19.07 4.24-4.24m5.66-5.66 4.24-4.24" />
                    </svg>
                    Conversion Settings
                  </button>

                  <button
                    className="btn btn-primary btn-convert"
                    onClick={handleConvert}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="16 3 21 3 21 8" />
                      <line x1="4" y1="20" x2="21" y2="3" />
                      <polyline points="21 16 21 21 16 21" />
                      <line x1="15" y1="15" x2="21" y2="21" />
                      <line x1="4" y1="4" x2="9" y2="9" />
                    </svg>
                    Convert to XLSX
                  </button>
                </div>
              </>
            )}

            {conversionStatus && (
              <ConversionStatus
                status={conversionStatus}
                fileName={convertedFile?.fileName}
                onDownload={handleDownload}
                onConvertAnother={handleConvertAnother}
              />
            )}
          </div>

          {history.length > 0 && (
            <div className="history-section">
              <ConversionHistory
                history={history}
                onReconvert={handleReconvert}
                onClearHistory={handleClearHistory}
              />
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>Built with React • Mock converter for demonstration</p>
        </div>
      </footer>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveSettings}
        initialSettings={settings}
      />
    </div>
  );
}

export default App;
