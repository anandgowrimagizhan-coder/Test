import { formatFileSize, formatDate } from '../utils/formatters';
import './ConversionHistory.css';

const ConversionHistory = ({ history, onReconvert, onClearHistory }) => {
  if (!history || history.length === 0) {
    return (
      <div className="conversion-history">
        <div className="history-header">
          <h2>Conversion History</h2>
        </div>
        <div className="history-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <p>No conversions yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="conversion-history">
      <div className="history-header">
        <h2>Conversion History</h2>
        <button className="btn-text btn-danger" onClick={onClearHistory}>
          Clear All
        </button>
      </div>

      <div className="history-list">
        {history.map((item) => (
          <div key={item.id} className="history-item">
            <div className="history-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>

            <div className="history-details">
              <div className="history-main">
                <h4>{item.originalFileName}</h4>
                <span className="arrow">→</span>
                <span className="converted-name">{item.convertedFileName}</span>
              </div>
              
              <div className="history-meta">
                <span>{formatDate(item.timestamp)}</span>
                <span className="dot">•</span>
                <span>{formatFileSize(item.fileSize)}</span>
              </div>

              {item.settings && (
                <div className="history-settings">
                  <span className="settings-badge">Sheet: {item.settings.sheetName}</span>
                  {item.settings.preserveFormatting && (
                    <span className="settings-badge">Formatted</span>
                  )}
                </div>
              )}
            </div>

            <div className="history-actions">
              <a
                href={item.downloadUrl}
                download={item.convertedFileName}
                className="btn-icon"
                title="Download"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </a>
              
              <button
                className="btn-icon"
                onClick={() => onReconvert(item)}
                title="Reconvert with same settings"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="23 4 23 10 17 10" />
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversionHistory;
