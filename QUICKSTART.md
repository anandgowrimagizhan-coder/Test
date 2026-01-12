# Quick Start Guide

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Testing the Application

### 1. Upload a PDF File

You can test with any PDF file:
- Drag and drop a PDF onto the upload zone
- Or click the zone to browse and select a PDF

### 2. View File Preview

After selecting a file, you'll see:
- A preview thumbnail
- File name
- File size
- Number of pages

### 3. Configure Settings (Optional)

Click "Conversion Settings" to customize:
- Sheet name
- Formatting options
- Content to include
- Row/column spacing

Click "Save Settings" when done.

### 4. Convert

Click the "Convert to XLSX" button and wait 2-3 seconds.

### 5. Download

Click "Download XLSX" to download the converted file.

### 6. Check History

Scroll down to see your conversion history. You can:
- Re-download any previous conversion
- Reconvert with the same settings
- Clear all history

## Project Structure

```
src/
├── components/          # UI Components
│   ├── FileUpload.*     # Drag & drop upload
│   ├── FilePreview.*    # File preview card
│   ├── SettingsModal.*  # Settings configuration
│   ├── ConversionStatus.* # Conversion progress/result
│   └── ConversionHistory.* # History list
├── hooks/
│   └── useConversionHistory.js # History state management
├── utils/
│   ├── mockApi.js       # Mock conversion API
│   └── formatters.js    # Utility functions
├── App.jsx              # Main app component
├── App.css              # App-level styles
├── main.jsx             # React entry point
└── index.css            # Global styles
```

## Key Files

- **`App.jsx`**: Main component that orchestrates all features
- **`mockApi.js`**: Simulated backend API calls
- **`useConversionHistory.js`**: LocalStorage persistence logic
- **`index.css`**: CSS variables and global styles

## Browser Console

Open the browser console to see:
- Conversion progress logs
- Settings when reconverting from history
- Any errors during conversion

## LocalStorage

Conversion history is stored in LocalStorage under the key:
`pdf-converter-history`

To clear manually:
```javascript
localStorage.removeItem('pdf-converter-history')
```

## Tips

1. **Test Error State**: The mock API has a 5% chance of failure - keep converting to see the error state
2. **Test Settings**: Try different settings and see them reflected in history badges
3. **Test Responsive**: Resize your browser window to see mobile/tablet layouts
4. **Test History**: Convert multiple files to populate the history list

## Customization

### Change Colors

Edit the CSS variables in `src/index.css`:
```css
:root {
  --primary-color: #2563eb;  /* Change primary color */
  --success-color: #10b981;  /* Change success color */
  /* etc. */
}
```

### Adjust Conversion Time

Edit the delay in `src/utils/mockApi.js`:
```javascript
await new Promise(resolve => setTimeout(resolve, 2500)); // Change 2500 to desired ms
```

### Modify Default Settings

Edit `defaultSettings` in `src/components/SettingsModal.jsx`:
```javascript
const defaultSettings = {
  sheetName: 'Sheet1',  // Change default sheet name
  // etc.
};
```

## Troubleshooting

**Issue**: Build fails
- Solution: Delete `node_modules` and `package-lock.json`, then run `npm install` again

**Issue**: Changes not reflecting
- Solution: Stop the dev server (Ctrl+C) and start it again with `npm run dev`

**Issue**: History not saving
- Solution: Check browser console for LocalStorage errors. Some browsers block LocalStorage in private mode.

## Next Steps

After getting familiar with the app:
1. Review the component structure in `src/components/`
2. Check out the mock API implementation in `src/utils/mockApi.js`
3. Experiment with the CSS in component `.css` files
4. Read `FEATURES.md` for detailed feature documentation
