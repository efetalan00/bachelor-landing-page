import React from 'react';
import logger from '../utils/logger';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, errorId: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        const eid = logger.error("Arayüz hatası yakalandı", "UI", error);
        this.setState({ errorId: eid });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '50px', textAlign: 'center' }}>
                    <h2>Ой! Щось пішло не так 🛠️</h2>
                    <p>Сталася непередбачена помилка.</p>
                    <p>Код помилки: <b>{this.state.errorId}</b></p>
                    <button onClick={() => window.location.reload()}>Оновити сторінку</button>
                </div>
            );
        }
        return this.props.children;
    }
}
export default ErrorBoundary;