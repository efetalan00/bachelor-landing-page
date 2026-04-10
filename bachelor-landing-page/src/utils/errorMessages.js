import React from 'react';
import logger from '../utils/logger';

class ErrorBoundary extends React.Component {
    state = { hasError: false, errorId: null };

    componentDidCatch(error, info) {
        const eid = logger.error("Arayüz hatası", "UI", error);
        this.setState({ hasError: true, errorId: eid });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '50px', textAlign: 'center', color: '#333' }}>
                    <h1>Ой! Щось пішло не так 🛠️</h1>
                    <p>Сталася непередбачена помилка.</p>
                    <p>Код помилки: <strong>{this.state.errorId}</strong></p>
                    <button onClick={() => window.location.reload()}>Оновити сторінку</button>
                </div>
            );
        }
        return this.props.children;
    }
}
export default ErrorBoundary;