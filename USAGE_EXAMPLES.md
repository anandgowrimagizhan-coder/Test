# Usage Examples

## Example 1: Basic Conversion

### User Flow
1. Open the application
2. Drag a PDF file onto the upload zone
3. Click "Convert to XLSX"
4. Wait for conversion (2-3 seconds)
5. Click "Download XLSX"

### Expected Result
- File is converted with default settings
- XLSX file downloads to device
- Conversion appears in history

---

## Example 2: Custom Settings Conversion

### User Flow
1. Upload a PDF file
2. Click "Conversion Settings" button
3. Modify settings:
   - Sheet name: "Q4 Report"
   - Uncheck "Include images"
   - Set row spacing: 2
4. Click "Save Settings"
5. Click "Convert to XLSX"
6. Download the converted file

### Expected Result
- Conversion uses custom settings
- History shows settings badges:
  - "Sheet: Q4 Report"
  - "Formatted" (if preserve formatting is enabled)

---

## Example 3: Reconvert from History

### User Flow
1. After converting some files, scroll to "Conversion History"
2. Find a previous conversion
3. Click the reconvert icon (circular arrow)
4. The settings from that conversion are loaded
5. Upload a new PDF file
6. Click "Convert to XLSX" (uses loaded settings)

### Expected Result
- Settings from history item are applied
- New file converted with same settings
- New conversion added to history

---

## Example 4: Download Previous Conversion

### User Flow
1. Scroll to "Conversion History"
2. Find a previous conversion
3. Click the download icon

### Expected Result
- Previously converted file re-downloads
- No need to reconvert

---

## Example 5: Clear History

### User Flow
1. Scroll to "Conversion History"
2. Click "Clear All" button
3. Confirm in the dialog
4. History is cleared

### Expected Result
- All history items removed
- "No conversions yet" message appears
- LocalStorage is cleared

---

## Example 6: Error Handling

### User Flow
1. Upload a PDF file
2. Click "Convert to XLSX"
3. Randomly (5% chance), conversion fails
4. Error message appears
5. Click "Try Again"
6. Upload same or different file
7. Convert again

### Expected Result
- Error state shows red X icon
- Clear error message displayed
- User can retry easily

---

## Example 7: Mobile Usage

### User Flow (on mobile device)
1. Open app on mobile browser
2. Tap the upload zone
3. Select PDF from device
4. View preview (stacked vertically)
5. Tap "Conversion Settings" (full-width button)
6. Scroll through settings
7. Tap "Save Settings"
8. Tap "Convert to XLSX" (full-width)
9. Tap "Download XLSX"

### Expected Result
- Mobile-optimized layout
- Full-width buttons
- Easy tap targets
- Scrollable settings modal

---

## Code Examples

### Customizing Default Settings

**File**: `src/components/SettingsModal.jsx`

```javascript
// Change these values:
const defaultSettings = {
  sheetName: 'Data',              // Change from 'Sheet1'
  preserveFormatting: false,      // Change from true
  includeHeaders: true,
  rowSpacing: 2,                  // Change from 1
  columnSpacing: 2,               // Change from 1
  includeTables: true,
  includeImages: true,            // Change from false
  includeText: true
};
```

### Customizing Conversion Delay

**File**: `src/utils/mockApi.js`

```javascript
export const convertPdfToXlsx = async (file, settings) => {
  // Change delay from 2500ms to 5000ms (5 seconds)
  await new Promise(resolve => setTimeout(resolve, 5000));
  
  // Rest of the function...
};
```

### Changing Colors

**File**: `src/index.css`

```css
:root {
  /* Change primary color to purple */
  --primary-color: #8b5cf6;
  --primary-hover: #7c3aed;
  
  /* Change success color to blue */
  --success-color: #3b82f6;
  
  /* Change error color to orange */
  --error-color: #f97316;
}
```

### Adding Custom Validation

**File**: `src/components/FileUpload.jsx`

```javascript
const handleDrop = (e) => {
  e.preventDefault();
  setIsDragging(false);

  const files = Array.from(e.dataTransfer.files);
  const pdfFile = files.find(file => file.type === 'application/pdf');

  if (pdfFile) {
    // Add custom validation
    const maxSize = 50 * 1024 * 1024; // 50MB
    if (pdfFile.size > maxSize) {
      alert('File is too large. Maximum size is 50MB.');
      return;
    }
    
    onFileSelect(pdfFile);
  } else {
    alert('Please upload a PDF file');
  }
};
```

### Modifying History Limit

**File**: `src/hooks/useConversionHistory.js`

```javascript
const addToHistory = (conversion) => {
  // Change from 20 to 50 items
  const newHistory = [conversion, ...history].slice(0, 50);
  setHistory(newHistory);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
};
```

---

## Testing Scenarios

### Scenario 1: Test All File Upload Methods

**Steps**:
1. Test drag and drop
2. Test click to browse
3. Test with valid PDF
4. Test with invalid file (e.g., .txt)
5. Test with multiple files (should select first PDF)

**Expected Results**:
- Valid PDFs accepted
- Invalid files rejected with alert
- Only one file selected at a time

### Scenario 2: Test Settings Persistence

**Steps**:
1. Change settings
2. Convert a file
3. Refresh the page
4. Open settings modal

**Expected Results**:
- Settings remain unchanged after refresh
- Last used settings are loaded

### Scenario 3: Test History Persistence

**Steps**:
1. Convert several files
2. Close browser tab
3. Reopen application
4. Check history section

**Expected Results**:
- All previous conversions visible
- Timestamps correctly formatted
- Download links still work

### Scenario 4: Test Responsive Behavior

**Steps**:
1. Open app on desktop (1200px+)
2. Resize to tablet (768px-1024px)
3. Resize to mobile (320px-768px)
4. Test all features at each size

**Expected Results**:
- Layout adjusts appropriately
- No horizontal scrolling
- All features accessible
- Touch targets appropriately sized

### Scenario 5: Test Error Recovery

**Steps**:
1. Upload file and convert
2. Keep trying until error occurs (5% chance)
3. Click "Try Again"
4. Upload same file
5. Convert again

**Expected Results**:
- Error clearly displayed
- "Try Again" button works
- State properly resets
- Subsequent conversion succeeds

---

## Common Use Cases

### Use Case 1: Batch Report Conversion

**Scenario**: User has multiple monthly reports to convert

**Steps**:
1. Convert first report with custom settings
2. Download and verify
3. For subsequent reports:
   - Upload new file
   - Use "Reconvert" from history to apply same settings
   - Download

**Benefits**:
- Settings reused automatically
- Consistent formatting across files
- History tracks all conversions

### Use Case 2: Quick One-Off Conversion

**Scenario**: User needs to quickly convert a single file

**Steps**:
1. Drag file onto upload zone
2. Click "Convert to XLSX" (uses defaults)
3. Download immediately

**Benefits**:
- Minimal clicks
- No configuration needed
- Fast workflow

### Use Case 3: Regular User with Preferences

**Scenario**: User frequently converts files with specific settings

**Steps**:
1. First time: Set custom settings
2. Convert file
3. Next time: Settings are remembered
4. Just upload and convert

**Benefits**:
- Settings persist across sessions
- No need to reconfigure each time
- Efficient workflow

---

## Developer Workflow Examples

### Adding a New Setting

1. Add to `defaultSettings` in `SettingsModal.jsx`
2. Add form field in modal body
3. Add handler for the new field
4. Use setting in `convertPdfToXlsx` function
5. Display in history if relevant

### Adding a New Component

1. Create `.jsx` and `.css` files in `src/components/`
2. Import component in `App.jsx`
3. Add state if needed
4. Pass props from App
5. Handle events in App

### Modifying API Behavior

1. Open `src/utils/mockApi.js`
2. Modify relevant function
3. Update return values as needed
4. Test in browser

### Changing Styles

1. For component-specific: Edit component's `.css` file
2. For global: Edit `src/index.css`
3. For colors: Update CSS variables in `src/index.css`
4. For layout: Update component CSS

---

## Debugging Tips

### Issue: File won't upload

**Check**:
- File type (must be PDF)
- Console for errors
- File size (though no limit in demo)

### Issue: Settings not saving

**Check**:
- Console for LocalStorage errors
- Browser privacy mode (blocks LocalStorage)
- Settings modal save button clicked

### Issue: History not persisting

**Check**:
- LocalStorage available
- `pdf-converter-history` key in LocalStorage
- Console for parse errors

### Issue: Styles not applying

**Check**:
- CSS file imported in component
- Class names match between JSX and CSS
- CSS variables defined in `index.css`
- Browser dev tools for computed styles

### Issue: Build fails

**Check**:
- All imports correct
- No syntax errors
- Dependencies installed
- `node_modules` not corrupted
