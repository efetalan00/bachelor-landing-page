import React, { useEffect } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import logger from './utils/logger';

function App() {
  useEffect(() => {
    logger.log('INFO', 'Uygulama başarıyla başlatıldı', 'MainApp');
  }, []);



  return (
    <ErrorBoundary>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Efe Talan - Lab 7</h1>
        <p>Loglama ve Hata Yönetimi Aktif!</p>
      </div>
    </ErrorBoundary>
  );
}

export default App;