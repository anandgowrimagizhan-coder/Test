export const convertPdfToXlsx = async (file, settings) => {
  await new Promise(resolve => setTimeout(resolve, 2500));
  
  if (Math.random() > 0.95) {
    throw new Error('Conversion failed. Please try again.');
  }
  
  return {
    success: true,
    fileName: file.name.replace('.pdf', '.xlsx'),
    fileSize: Math.floor(file.size * 0.8),
    downloadUrl: URL.createObjectURL(new Blob(['Mock XLSX data'], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })),
    timestamp: new Date().toISOString(),
    settings: settings
  };
};

export const generatePdfPreview = async (file) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return {
    thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI1MCIgZmlsbD0iI2Y5ZmFmYiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlBERiBQcmV2aWV3PC90ZXh0Pjwvc3ZnPg==',
    pageCount: Math.floor(Math.random() * 10) + 1,
    fileName: file.name,
    fileSize: file.size
  };
};

export const getMockHistory = () => {
  const mockFiles = [
    { name: 'invoice_2024.pdf', size: 245760 },
    { name: 'report_q4.pdf', size: 512000 },
    { name: 'statement.pdf', size: 128000 }
  ];
  
  return mockFiles.map((file, index) => {
    const date = new Date();
    date.setHours(date.getHours() - (index + 1));
    
    return {
      id: `conversion-${Date.now()}-${index}`,
      originalFileName: file.name,
      convertedFileName: file.name.replace('.pdf', '.xlsx'),
      timestamp: date.toISOString(),
      fileSize: file.size,
      settings: {
        sheetName: 'Sheet1',
        preserveFormatting: true,
        includeHeaders: true,
        rowSpacing: 1,
        columnSpacing: 1
      },
      downloadUrl: '#'
    };
  });
};
