# PDF to XLSX Converter

A clean, minimalist web application for converting PDF files to XLSX (Excel) format. Built with React and Vite.

## Features

### 1. File Upload
- **Drag & Drop Interface**: Intuitive drag-and-drop zone for PDF files
- **File Picker Alternative**: Traditional file selection button
- **Visual Feedback**: Hover and drag-over states for better UX
- **File Validation**: Accepts only PDF files with proper validation

### 2. File Preview
- **PDF Preview**: Display preview of the selected PDF file
- **File Information**: Show file name, size, and page count
- **File Management**: Option to select a different file before conversion

### 3. PDF Parsing Settings
- **Customizable Sheet Name**: Set the name of the Excel sheet
- **Formatting Options**:
  - Preserve original PDF formatting
  - Include table headers automatically
- **Content Selection**:
  - Include/exclude tables
  - Include/exclude images
  - Include/exclude text content
- **Spacing Controls**: Adjust row and column spacing
- **Settings Persistence**: Save and apply settings for conversion

### 4. Conversion & History
- **Mock Conversion**: Simulated conversion process (2-3 seconds)
- **Loading States**: Visual feedback during conversion
- **Success/Error Messages**: Clear status indicators
- **Download Functionality**: Download converted XLSX files
- **Conversion History**:
  - Track all conversions with timestamps
  - View original file names and settings used
  - Re-download previous conversions
  - Reconvert with the same settings
  - Clear history option

## Technology Stack

- **React 19**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **CSS3**: Custom styling with CSS variables for theming
- **LocalStorage**: Persist conversion history

## Project Structure

```
pdf-to-xlsx-converter/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── FileUpload.jsx
│   │   ├── FileUpload.css
│   │   ├── FilePreview.jsx
│   │   ├── FilePreview.css
│   │   ├── SettingsModal.jsx
│   │   ├── SettingsModal.css
│   │   ├── ConversionStatus.jsx
│   │   ├── ConversionStatus.css
│   │   ├── ConversionHistory.jsx
│   │   └── ConversionHistory.css
│   ├── hooks/          # Custom React hooks
│   │   └── useConversionHistory.js
│   ├── utils/          # Utility functions
│   │   ├── mockApi.js
│   │   └── formatters.js
│   ├── App.jsx         # Main app component
│   ├── App.css         # App styles
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pdf-to-xlsx-converter
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Mock API

The application uses mock APIs to simulate the conversion process:

- **`convertPdfToXlsx(file, settings)`**: Simulates PDF to XLSX conversion (2.5s delay)
- **`generatePdfPreview(file)`**: Generates mock preview data (0.5s delay)
- **`getMockHistory()`**: Returns sample conversion history

## Features in Detail

### Responsive Design
- Desktop-optimized layout (1200px max-width)
- Tablet-friendly responsive breakpoints
- Mobile-optimized UI components

### User Experience
- Smooth transitions and animations
- Loading states for async operations
- Clear error handling and messaging
- Accessible keyboard navigation
- Visual feedback for all interactions

### Data Persistence
- Conversion history stored in browser's LocalStorage
- Settings remembered for next conversion
- Up to 20 most recent conversions saved

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

ISC

## Notes

This is a demonstration project with mock conversion functionality. In a production environment, you would need to:

1. Implement actual PDF parsing and XLSX generation
2. Add backend API for file processing
3. Implement file size limits and validation
4. Add authentication and user accounts
5. Implement proper error handling and logging
6. Add analytics and monitoring
