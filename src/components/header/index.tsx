import { useContext } from 'react'
import { UserContext } from '../../contexts/userContext';
import { Sun, Moon, FileDown } from 'lucide-react';
import { useTheme } from '../../contexts/themeContext';

export function Header() {
    const user = useContext(UserContext)
    const {theme, toggleTheme} = useTheme();

    return (
        <header className={`fixed inset-x-0 top-0 z-40 border-b ${theme === 'light' ? 'border-primary-500/15 bg-light-primary/95' : 'border-primary-100/10 bg-dark-primary/95'} backdrop-blur-md`}>
            <div className="mx-auto flex min-h-16 w-full md:max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
                <a href="#top" className="gradient-text text-lg font-black tracking-tight sm:text-xl" aria-label="Voltar ao início">
                    {user ? `<${user.name?.split(' ')[0]}/>` : '<Otacilio/>'}
                </a>
                <nav aria-label="Navegação principal" className="hidden items-center gap-5 md:flex">
                    <a href="#projects" className={`${theme === 'light' ? 'text-primary-600 hover:text-primary-500' : 'text-primary-100 hover:text-white'} text-sm font-bold transition-colors`}>Projetos</a>
                    <a href="#experience" className={`${theme === 'light' ? 'text-primary-600 hover:text-primary-500' : 'text-primary-100 hover:text-white'} text-sm font-bold transition-colors`}>Experiência</a>
                    <a href="#about" className={`${theme === 'light' ? 'text-primary-600 hover:text-primary-500' : 'text-primary-100 hover:text-white'} text-sm font-bold transition-colors`}>Sobre</a>
                    <a href="#contact" className={`${theme === 'light' ? 'text-primary-600 hover:text-primary-500' : 'text-primary-100 hover:text-white'} text-sm font-bold transition-colors`}>Contato</a>
                    <a href="https://bit.ly/otaciliow" target="_blank" rel="noopener noreferrer" className={`${theme === 'light' ? 'text-primary-600 hover:text-primary-500' : 'text-primary-100 hover:text-white'} flex items-center gap-1 text-sm font-bold transition-colors`} aria-label="Abrir currículo em nova aba">
                        Currículo
                        <FileDown size={15} />
                    </a>
                </nav>
                <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
                    aria-pressed={theme === 'dark'}
                    className={`relative flex h-8 w-14 shrink-0 cursor-pointer items-center justify-between rounded-full border px-1.5 shadow-inner ${theme === 'light' ? 'border-primary-500/40 bg-white' : 'border-primary-100/30 bg-dark-primary'}`}
                >
                    <Sun size={14} aria-hidden="true" className={theme === 'light' ? 'text-primary-600' : 'text-primary-100'} />
                    <Moon size={14} aria-hidden="true" className={theme === 'light' ? 'text-primary-600' : 'text-primary-100'} />
                    <span className={`absolute h-5 w-5 rounded-full shadow-md transition-transform duration-300 ${theme === 'light' ? 'translate-x-0 bg-primary-500' : 'translate-x-6 bg-primary-100'}`} aria-hidden="true" />
                </button>
            </div>
            <nav aria-label="Navegação móvel" className={`flex overflow-x-auto border-t px-4 py-2 md:hidden ${theme === 'light' ? 'border-primary-500/10' : 'border-primary-100/10'}`}>
                <div className="mx-auto flex min-w-max items-center gap-5">
                    <a href="#projects" className={`${theme === 'light' ? 'text-primary-600' : 'text-primary-100'} text-xs font-bold`}>Projetos</a>
                    <a href="#experience" className={`${theme === 'light' ? 'text-primary-600' : 'text-primary-100'} text-xs font-bold`}>Experiência</a>
                    <a href="#about" className={`${theme === 'light' ? 'text-primary-600' : 'text-primary-100'} text-xs font-bold`}>Sobre</a>
                    <a href="#contact" className={`${theme === 'light' ? 'text-primary-600' : 'text-primary-100'} text-xs font-bold`}>Contato</a>
                </div>
            </nav>
        </header>
    )
}