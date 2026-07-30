import { useTheme } from '../../lib';
import { IconButton } from '../IconButton';
export function ThemeToggle() { const { theme, toggleTheme } = useTheme(); return <IconButton label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} icon={<span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>} variant="ghost" onClick={toggleTheme} />; }
