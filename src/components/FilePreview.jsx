import { useEffect, useState } from 'react';
import { formatFileSize, truncateFileName } from '../utils/formatters';
import { generatePdfPreview } from '../utils/mockApi';
import './FilePreview.css';

const FilePreview = ({ file, onRemove }) => {
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (file) {
      setLoading(true);
      generatePdfPreview(file).then(previewData => {
        setPreview(previewData);
        setLoading(false);
      });
    }
  }, [file]);

  if (loading) {
    return (
      <div className="file-preview">
        <div className="preview-loading">Loading preview...</div>
      </div>
    );
  }

  if (!preview) return null;

  return (
    <div className="file-preview">
      <div className="preview-header">
        <h3>Selected File</h3>
        <button className="btn-text" onClick={onRemove}>
          Change File
        </button>
      </div>

      <div className="preview-content">
        <div className="preview-thumbnail">
          <img src={preview.thumbnail} alt="PDF Preview" />
        </div>

        <div className="preview-info">
          <div className="info-item">
            <span className="info-label">File Name:</span>
            <span className="info-value">{truncateFileName(preview.fileName, 40)}</span>
          </div>
          <div className="info-row">
            <div className="info-item">
              <span className="info-label">File Size</span>
              <span className="info-value">{formatFileSize(preview.fileSize)}</span>
            </div>
            <div className="info-divider"></div>
            <div className="info-item">
              <span className="info-label">Pages</span>
              <span className="info-value">{preview.pageCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilePreview;
