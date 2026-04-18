import { useTheme } from "./ThemeProvider";

const ThemeSwitcher = () => {
    // Достаем данные из контекста
    const { theme, toggleTheme } = useTheme();

    return (
        <div style={{ padding: '20px' }}>
            <button className="toggleTheme" onClick={toggleTheme}>
                {theme === 'light' ? '🌙' : '☀️'}
            </button>
        </div>
    );
};
export default ThemeSwitcher;