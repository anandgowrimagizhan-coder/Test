import './ConversionStatus.css';

const ConversionStatus = ({ status, fileName, onDownload, onConvertAnother }) => {
  if (status === 'converting') {
    return (
      <div className="conversion-status converting">
        <div className="status-icon">
          <div className="spinner"></div>
        </div>
        <h3>Converting your file...</h3>
        <p>This may take a few moments</p>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="conversion-status success">
        <div className="status-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h3>Conversion Complete!</h3>
        <p>{fileName} is ready to download</p>
        
        <div className="status-actions">
          <button className="btn btn-primary" onClick={onDownload}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download XLSX
          </button>
          <button className="btn btn-secondary" onClick={onConvertAnother}>
            Convert Another File
          </button>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="conversion-status error">
        <div className="status-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        </div>
        <h3>Conversion Failed</h3>
        <p>There was an error converting your file. Please try again.</p>
        
        <div className="status-actions">
          <button className="btn btn-primary" onClick={onConvertAnother}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default ConversionStatus;
