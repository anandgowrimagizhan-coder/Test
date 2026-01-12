# Architecture Documentation

## Component Hierarchy

```
App (src/App.jsx)
├── Header
├── Main
│   ├── Converter Section
│   │   ├── FileUpload (when no file selected)
│   │   ├── FilePreview (when file selected)
│   │   ├── Action Panel (buttons)
│   │   └── ConversionStatus (during/after conversion)
│   └── History Section
│       └── ConversionHistory
└── Footer
└── SettingsModal (conditional)
```

## State Management

### App-Level State (src/App.jsx)

```javascript
{
  selectedFile: File | null,           // Currently selected PDF file
  settings: Object,                    // Conversion settings
  isSettingsOpen: boolean,             // Settings modal visibility
  conversionStatus: string | null,     // 'converting', 'success', 'error'
  convertedFile: Object | null         // Result of conversion
}
```

### Custom Hook: useConversionHistory

**Location**: `src/hooks/useConversionHistory.js`

**Purpose**: Manages conversion history with LocalStorage persistence

**State**:
```javascript
{
  history: Array<ConversionRecord>  // Array of conversion records
}
```

**Methods**:
- `addToHistory(conversion)` - Add new conversion to history
- `clearHistory()` - Clear all history
- `removeFromHistory(id)` - Remove specific conversion

**Storage**:
- Key: `pdf-converter-history`
- Max items: 20 (oldest removed automatically)

## Data Structures

### ConversionRecord

```javascript
{
  id: string,                    // Unique ID: 'conversion-{timestamp}'
  originalFileName: string,      // Original PDF file name
  convertedFileName: string,     // Generated XLSX file name
  timestamp: string,             // ISO 8601 timestamp
  fileSize: number,              // File size in bytes
  settings: ConversionSettings,  // Settings used for conversion
  downloadUrl: string            // Blob URL for download
}
```

### ConversionSettings

```javascript
{
  sheetName: string,            // Excel sheet name
  preserveFormatting: boolean,  // Preserve PDF formatting
  includeHeaders: boolean,      // Auto-detect table headers
  rowSpacing: number,           // Row spacing (0-10)
  columnSpacing: number,        // Column spacing (0-10)
  includeTables: boolean,       // Include tables
  includeImages: boolean,       // Include images
  includeText: boolean          // Include text content
}
```

### PreviewData

```javascript
{
  thumbnail: string,   // Base64-encoded SVG thumbnail
  pageCount: number,   // Number of pages in PDF
  fileName: string,    // File name
  fileSize: number     // File size in bytes
}
```

## Component API

### FileUpload

**Props**:
```javascript
{
  onFileSelect: (file: File) => void  // Callback when file is selected
}
```

**Events**:
- File drop
- File input change
- Click to browse

### FilePreview

**Props**:
```javascript
{
  file: File,                       // PDF file to preview
  onRemove: () => void              // Callback to remove file
}
```

**State**:
- `preview`: Preview data from API
- `loading`: Loading state

### SettingsModal

**Props**:
```javascript
{
  isOpen: boolean,                  // Modal visibility
  onClose: () => void,              // Close callback
  onSave: (settings) => void,       // Save callback
  initialSettings: Object           // Initial settings values
}
```

**State**:
- `settings`: Current form values

**Actions**:
- Save settings
- Reset to defaults
- Cancel

### ConversionStatus

**Props**:
```javascript
{
  status: string,                   // 'converting' | 'success' | 'error'
  fileName: string,                 // Converted file name
  onDownload: () => void,           // Download callback
  onConvertAnother: () => void      // Reset callback
}
```

**Renders**:
- Converting: Spinner + message
- Success: Checkmark + download button
- Error: Error icon + retry button

### ConversionHistory

**Props**:
```javascript
{
  history: Array<ConversionRecord>, // History items
  onReconvert: (item) => void,      // Reconvert callback
  onClearHistory: () => void        // Clear all callback
}
```

**Features**:
- Empty state when no history
- List of conversions with metadata
- Download and reconvert actions
- Clear all button

## Data Flow

### File Upload Flow

```
User Action → FileUpload
    ↓
onFileSelect(file)
    ↓
App.handleFileSelect(file)
    ↓
Update state: selectedFile = file
    ↓
Render FilePreview
    ↓
FilePreview.useEffect()
    ↓
generatePdfPreview(file) API call
    ↓
Update preview state
    ↓
Display preview to user
```

### Conversion Flow

```
User clicks "Convert" → App.handleConvert()
    ↓
Set status: 'converting'
    ↓
Render ConversionStatus (spinner)
    ↓
convertPdfToXlsx(file, settings) API call
    ↓
Wait 2.5 seconds (mock delay)
    ↓
Success? → Set status: 'success', store result
    ↓
Add to history: addToHistory(conversionRecord)
    ↓
Save to LocalStorage
    ↓
Render ConversionStatus (success)
    ↓
User clicks "Download"
    ↓
Create blob link and trigger download
```

### Settings Flow

```
User clicks "Conversion Settings" → App
    ↓
Set isSettingsOpen: true
    ↓
Render SettingsModal with initialSettings
    ↓
User modifies settings in modal
    ↓
User clicks "Save Settings"
    ↓
SettingsModal.onSave(newSettings)
    ↓
App.handleSaveSettings(newSettings)
    ↓
Update state: settings = newSettings
    ↓
Close modal: isSettingsOpen: false
```

### History Flow

```
Page load → App.useEffect()
    ↓
useConversionHistory() hook init
    ↓
Read from LocalStorage
    ↓
Parse JSON or load mock data
    ↓
Set history state
    ↓
Render ConversionHistory
    ↓
User clicks reconvert
    ↓
App.handleReconvert(historyItem)
    ↓
Load settings from historyItem
    ↓
Update settings state
```

## API Layer

### Mock API (src/utils/mockApi.js)

**convertPdfToXlsx(file, settings)**
- Simulates conversion process
- Delay: 2500ms
- Failure rate: 5%
- Returns: ConversionResult

**generatePdfPreview(file)**
- Simulates preview generation
- Delay: 500ms
- Returns: PreviewData

**getMockHistory()**
- Returns sample history data
- Used for initial population
- Returns: Array<ConversionRecord>

## Utility Functions

### Formatters (src/utils/formatters.js)

**formatFileSize(bytes)**
- Converts bytes to KB/MB/GB
- Returns: string (e.g., "1.5 MB")

**formatDate(dateString)**
- Converts ISO date to relative time
- Returns: string (e.g., "5 minutes ago")

**truncateFileName(fileName, maxLength)**
- Truncates long file names
- Preserves extension
- Returns: string

## Styling Architecture

### Global Styles (src/index.css)
- CSS reset
- CSS variables (colors, spacing, shadows)
- Base element styles
- Container utilities

### Component Styles
- Each component has its own CSS file
- Scoped to component class names
- Uses CSS variables for consistency
- Responsive breakpoints at 768px

### CSS Naming Convention
- `.component-name` - Root class
- `.component-name-element` - Child elements
- `.component-name--modifier` - Variations
- Use semantic class names

## Performance Considerations

### Optimizations
1. **Component memoization**: None needed (small app)
2. **LocalStorage**: Async read/write in hooks
3. **File handling**: No real file processing
4. **Blob URLs**: Created for mock downloads
5. **Transitions**: GPU-accelerated CSS

### Bundle Size
- React: ~210KB (gzipped: ~65KB)
- CSS: ~11KB (gzipped: ~2.5KB)
- Total: ~221KB (gzipped: ~67.5KB)

## Error Handling

### File Upload
- Type validation (PDF only)
- Size check (in production)
- Alert on invalid file

### Conversion
- Try-catch around API call
- Error state with retry option
- Console logging

### History
- Try-catch around LocalStorage
- Fallback to mock data
- Console error logging

## Testing Strategy

### Manual Testing Checklist
- [ ] File upload via drag & drop
- [ ] File upload via file picker
- [ ] Invalid file type rejection
- [ ] File preview display
- [ ] Settings modal open/close
- [ ] Settings form validation
- [ ] Conversion success flow
- [ ] Conversion error flow (trigger via 5% failure)
- [ ] Download converted file
- [ ] History display
- [ ] History persistence (refresh page)
- [ ] Reconvert from history
- [ ] Clear history
- [ ] Responsive layout (mobile/tablet/desktop)

### Browser Testing
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Future Architecture Improvements

### For Production
1. **Backend API**: Replace mock API with real endpoints
2. **File Processing**: Implement actual PDF parsing
3. **Authentication**: Add user accounts
4. **Cloud Storage**: Store conversions in cloud
5. **Progress Tracking**: Real-time conversion progress
6. **Batch Processing**: Multiple file conversion
7. **Error Tracking**: Sentry or similar
8. **Analytics**: Usage tracking
9. **Testing**: Unit tests, integration tests, E2E tests
10. **Type Safety**: Migrate to TypeScript
