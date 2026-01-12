# PDF to XLSX Converter - Feature Overview

## 🎨 Design Philosophy

This application follows a clean, minimalist design approach with:
- Generous white space
- Soft shadows and subtle borders
- Primary blue color scheme (#2563eb)
- Consistent border radius and spacing
- Smooth transitions and animations

## ✨ Key Features

### 1. File Upload Interface

**Location**: `src/components/FileUpload.jsx`

- **Drag & Drop Zone**
  - Large, obvious drop target with visual feedback
  - Changes appearance on hover and during drag
  - File type validation (PDF only)

- **File Picker Fallback**
  - Hidden file input triggered by clicking anywhere in the drop zone
  - Accepts `.pdf` files only

- **Visual States**
  - Default: Subtle border with upload icon
  - Hover: Blue border with light blue background
  - Dragging: Darker blue background with scale animation

### 2. File Preview

**Location**: `src/components/FilePreview.jsx`

- **Mock PDF Preview**
  - Displays a placeholder thumbnail (SVG-based)
  - Shows file metadata:
    - File name (with truncation for long names)
    - File size (formatted in KB/MB)
    - Page count

- **Change File Option**
  - Button to select a different file
  - Resets conversion state

### 3. Conversion Settings Modal

**Location**: `src/components/SettingsModal.jsx`

**General Settings:**
- Custom sheet name input

**Formatting Options:**
- Preserve original formatting (checkbox)
- Include table headers (checkbox)

**Content Selection:**
- Include tables (checkbox)
- Include images (checkbox)
- Include text content (checkbox)

**Spacing Controls:**
- Row spacing (number input, 0-10)
- Column spacing (number input, 0-10)

**Actions:**
- Reset to default settings
- Cancel (close modal)
- Save settings

### 4. Conversion Process

**Location**: `src/components/ConversionStatus.jsx`

**Three States:**

1. **Converting**
   - Animated spinner
   - "Converting your file..." message
   - Simulated 2.5-second delay

2. **Success**
   - Green checkmark icon
   - Success message with file name
   - Download button (primary action)
   - "Convert Another File" button

3. **Error**
   - Red X icon
   - Error message
   - "Try Again" button

### 5. Conversion History

**Location**: `src/components/ConversionHistory.jsx`

**Features:**
- Lists up to 20 most recent conversions
- Stored in browser's LocalStorage
- Persists across sessions

**Each History Item Shows:**
- Original file name → Converted file name
- Timestamp (relative: "5 minutes ago" or absolute date)
- File size
- Settings used (as badges)

**Actions:**
- Download converted file
- Reconvert with same settings
- Clear all history (with confirmation)

### 6. Mock API

**Location**: `src/utils/mockApi.js`

**Functions:**

1. `convertPdfToXlsx(file, settings)`
   - Simulates 2.5-second conversion
   - 5% chance of random failure (for error state testing)
   - Returns mock XLSX data with download URL

2. `generatePdfPreview(file)`
   - Simulates 0.5-second preview generation
   - Returns mock preview with SVG thumbnail

3. `getMockHistory()`
   - Returns 3 sample conversion records
   - Used for initial history population

### 7. Utility Functions

**Location**: `src/utils/formatters.js`

- `formatFileSize(bytes)` - Converts bytes to KB/MB/GB
- `formatDate(dateString)` - Converts to relative time or date
- `truncateFileName(fileName, maxLength)` - Truncates long file names

### 8. Custom Hook

**Location**: `src/hooks/useConversionHistory.js`

- Manages conversion history state
- Handles LocalStorage persistence
- Provides:
  - `history` - Array of conversion records
  - `addToHistory(conversion)` - Add new conversion
  - `clearHistory()` - Clear all history
  - `removeFromHistory(id)` - Remove single item

## 🎯 User Flow

1. **Upload**: User drags PDF file or clicks to browse
2. **Preview**: File preview appears with metadata
3. **Configure** (Optional): User opens settings modal and customizes conversion options
4. **Convert**: User clicks "Convert to XLSX" button
5. **Download**: After 2-3 seconds, download button appears
6. **History**: Conversion is automatically added to history
7. **Repeat**: User can convert another file or download previous conversions from history

## 📱 Responsive Design

**Breakpoint**: 768px

**Desktop (>768px):**
- Two-column layouts where applicable
- Larger buttons and spacing
- Side-by-side action buttons

**Tablet/Mobile (≤768px):**
- Single-column layouts
- Stacked buttons
- Reduced padding and font sizes
- Full-width action buttons

## 🎨 Color Palette

```css
--primary-color: #2563eb (Blue)
--primary-hover: #1d4ed8 (Darker Blue)
--success-color: #10b981 (Green)
--error-color: #ef4444 (Red)
--text-primary: #1f2937 (Dark Gray)
--text-secondary: #6b7280 (Medium Gray)
--border-color: #e5e7eb (Light Gray)
--bg-gray: #f9fafb (Off White)
--bg-white: #ffffff (White)
```

## 🔧 Technical Implementation

**State Management:**
- React hooks (useState, useEffect)
- Custom hook for history management
- LocalStorage for persistence

**Styling:**
- Pure CSS with CSS variables
- Component-scoped styles (separate CSS files)
- Mobile-first responsive design
- Smooth transitions and animations

**Components:**
- Functional components with hooks
- Props-based communication
- Event handlers passed as props
- Controlled form inputs

## 🚀 Future Enhancements

Potential improvements for a production version:
- Real PDF parsing and XLSX generation
- Backend API integration
- User authentication
- File upload progress bars
- Batch conversion support
- Cloud storage integration
- Advanced PDF parsing options
- Custom column mapping
- Error logging and analytics
