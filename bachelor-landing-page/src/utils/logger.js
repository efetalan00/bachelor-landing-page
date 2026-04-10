const logger = {
    log: (level, message, moduleName = 'General') => {
        const time = new Date().toLocaleString('uk-UA');
        console.log(`%c[${time}] [${level}] [${moduleName}]: ${message}`, 'color: blue; font-weight: bold');
    },
    error: (message, moduleName, err) => {
        const errorId = `ID-${Math.random().toString(36).toUpperCase().substring(2, 7)}`;
        console.error(`%c[ERROR] ${moduleName}: ${message} (Ref: ${errorId})`, 'color: red; font-weight: bold', err);
        return errorId;
    }
};
export default logger;