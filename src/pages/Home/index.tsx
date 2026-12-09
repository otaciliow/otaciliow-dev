import { useState, useEffect, useContext, useRef, useCallback } from 'react';
import { db } from '../../services/firebaseConnection';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/pagination';

import { UserContext } from '../../contexts/userContext';
import { ThemeContext } from '../../contexts/themeContext';
import { ReposProps } from '../../interfaces/IReposProps';

import { Container } from '../../components/container';
import { ScrollToTopButton } from '../../components/scrollButton';

import {
    ArrowDown,
    ArrowRight,
    Braces,
    BriefcaseBusiness,
    Database,
    ExternalLink,
    Github,
    GraduationCap,
    Linkedin,
    LoaderCircle,
    Mail,
    Network,
    Server,
    X,
} from 'lucide-react';

const skillGroups = [
    {
        title: 'Front-end',
        icon: Braces,
        items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Vite'],
    },
    {
        title: 'Back-end',
        icon: Server,
        items: ['Node.js', 'Supabase', 'Firebase', 'APIs REST', 'GraphQL'],
    },
    {
        title: 'Dados',
        icon: Database,
        items: ['SQL', 'Python', 'Databricks', 'Pandas'],
    },
    {
        title: 'Ferramentas',
        icon: Network,
        items: ['Git', 'Google Cloud Platform (GCP)', 'Docker', 'n8n', 'Cypress', 'Vitest'],
    },
];

export function Home() {
    const user = useContext(UserContext);
    const { theme } = useContext(ThemeContext);
    const [repos, setRepos] = useState<ReposProps[]>([]);
    const [selectedRepo, setSelectedRepo] = useState<ReposProps | null>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const previouslyFocusedRef = useRef<HTMLElement | null>(null);

    const openModal = (repo: ReposProps) => {
        previouslyFocusedRef.current = document.activeElement as HTMLElement;
        setSelectedRepo(repo);
        document.body.classList.add('no-scroll');
    };

    const closeModal = useCallback(() => {
        setSelectedRepo(null);
        document.body.classList.remove('no-scroll');
        previouslyFocusedRef.current?.focus();
    }, []);

    useEffect(() => {
        const linksRef = query(
            collection(db, "active-display"),
            orderBy("order", "asc")
        );

        const unsub = onSnapshot(linksRef, (snapshot) => {
            const projectList = snapshot.docs.map((projectDoc) => ({
                id: projectDoc.id,
                name: projectDoc.data().name,
                order: projectDoc.data().order,
                description: projectDoc.data().description,
                url: projectDoc.data().url,
                topics: projectDoc.data().topics || [],
                previewImage: projectDoc.data().previewImage,
                publishedUrl: projectDoc.data().publishedUrl,
            })) as ReposProps[];

            setRepos(projectList);
        });

        return () => unsub();
    }, []);

    useEffect(() => {
        if (!selectedRepo) {
            return;
        }

        closeButtonRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closeModal();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedRepo, closeModal]);

    if (!user) {
        return (
            <Container>
                <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4" role="status" aria-live="polite">
                    <h1 className="text-xl font-bold">Carregando...</h1>
                    <LoaderCircle size={36} className="animate-spin text-primary-500" aria-hidden="true" />
                </div>
            </Container>
        );
    }

    const firstName = user.name?.split(' ')[0] || 'Otacilio';
    const accentText = theme === 'light' ? 'text-primary-600' : 'text-primary-100';
    const mutedText = theme === 'light' ? 'text-slate-600' : 'text-slate-300';
    const surfaceText = theme === 'light' ? 'text-slate-900' : 'text-slate-100';

    return (
        <div id="top" className="site-shell">
            <Container>
                <section className="hero-section flex min-h-[calc(100vh-4rem)] items-center pt-28 pb-10 md:pt-24" aria-labelledby="hero-title">
                    <div className="grid w-full items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
                        <div className="max-w-3xl">
                            <p className={`section-kicker mb-5 text-xs font-black ${accentText}`}>Desenvolvedor de Software</p>
                            <h1 id="hero-title" className="gradient-name text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                                Otacilio de Moraes Lima
                            </h1>
                            <p className={`mt-6 max-w-2xl text-lg leading-8 sm:text-xl ${mutedText}`}>
                                Desenvolvo aplicações e soluções de software, conectando tecnologias, APIs
                                e automações para criar sistemas eficientes, escaláveis e bem estruturados.
                            </p>
                            <div className="mt-7 flex flex-wrap gap-2" aria-label="Principais tecnologias">
                                {['React', 'TypeScript', 'JavaScript', 'Node.js', 'Python'].map((technology) => (
                                    <span key={technology} className={`technology-gradient rounded-full border px-3 py-1.5 text-sm font-bold ${theme === 'light' ? 'border-primary-500/30 text-primary-600' : 'border-primary-100/20 text-primary-100'}`}>
                                        {technology}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-9 flex flex-wrap items-center gap-3">
                                <a href="#projects" className="gradient-button flex min-h-11 items-center gap-2 rounded-md px-5 py-3 text-sm font-black text-white transition-all duration-200 hover:-translate-y-0.5">
                                    Ver projetos
                                    <ArrowDown size={17} aria-hidden="true" />
                                </a>
                                <a href="#contact" className={`flex min-h-11 items-center gap-2 rounded-md border px-5 py-3 text-sm font-black transition-colors ${theme === 'light' ? 'border-primary-500/35 text-primary-600 hover:bg-primary-100/40' : 'border-primary-100/25 text-primary-100 hover:bg-primary-400/10'}`}>
                                    Entrar em contato
                                    <ArrowRight size={17} aria-hidden="true" />
                                </a>
                            </div>
                            <div className="mt-8 flex items-center gap-3">
                                {user.profileUrl && (
                                    <a href={user.profileUrl} target="_blank" rel="noopener noreferrer" className={`flex h-10 w-10 items-center justify-center rounded-md border transition-transform hover:-translate-y-0.5 ${theme === 'light' ? 'border-primary-500/30 text-primary-600' : 'border-primary-100/20 text-primary-100'}`} aria-label="Abrir GitHub em nova aba">
                                        <Github size={20} />
                                    </a>
                                )}
                                {user.profileLinkedin && (
                                    <a href={user.profileLinkedin} target="_blank" rel="noopener noreferrer" className={`flex h-10 w-10 items-center justify-center rounded-md border transition-transform hover:-translate-y-0.5 ${theme === 'light' ? 'border-primary-500/30 text-primary-600' : 'border-primary-100/20 text-primary-100'}`} aria-label="Abrir LinkedIn em nova aba">
                                        <Linkedin size={20} />
                                    </a>
                                )}
                            </div>
                        </div>
                        <div className="flex justify-center lg:justify-end">
                            <div className={`profile-gradient surface-card w-full max-w-sm rounded-2xl p-5 ${theme === 'light' ? 'text-slate-900' : 'text-slate-100'}`}>
                                <img src={user.avatar} alt={`Foto de perfil de ${user.name}`} className="aspect-square w-full rounded-xl object-cover" loading="eager" />
                            </div>
                        </div>
                    </div>
                </section>

                <section id="projects" className="py-10" aria-labelledby="projects-title">
                    <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className={`section-kicker text-xs font-black ${accentText}`}>Portfólio selecionado</p>
                            <h2 id="projects-title" className="mt-2 text-3xl font-black sm:text-4xl">Projetos em destaque</h2>
                        </div>
                    </div>

                    {repos.length > 0 ? (
                        <Swiper
                            modules={[Mousewheel, Pagination, Autoplay]}
                            spaceBetween={20}
                            slidesPerView={1}
                            slidesPerGroup={1}
                            mousewheel={{ forceToAxis: true }}
                            pagination={{ clickable: true }}
                            autoplay={{ delay: 7000, pauseOnMouseEnter: true, disableOnInteraction: false }}
                            className="w-full pb-12"
                            breakpoints={{
                                768: { slidesPerView: 2, slidesPerGroup: 1 },
                                1180: { slidesPerView: 3, slidesPerGroup: 1 },
                            }}
                        >
                            {repos.map((repo) => (
                                <SwiperSlide key={repo.id} className="project-slide pb-2">
                                    <button
                                        type="button"
                                        onClick={() => openModal(repo)}
                                        className={`project-card surface-card flex w-full flex-col rounded-xl text-left transition-transform hover:-translate-y-1 ${theme === 'light' ? 'bg-white' : 'bg-dark-primary'}`}
                                        aria-label={`Ver detalhes do projeto ${repo.name}`}
                                    >
                                        {repo.previewImage ? (
                                            <img src={`/projects/${repo.previewImage}.png`} alt={`Preview do projeto ${repo.name}`} className="project-card-image w-full border-b border-primary-500/10" loading="lazy" />
                                        ) : (
                                            <div className={`project-card-image flex w-full items-center justify-center border-b border-primary-500/10 ${theme === 'light' ? 'bg-primary-100/50' : 'bg-primary-400/10'}`}>
                                                <Braces size={44} className={accentText} aria-hidden="true" />
                                            </div>
                                        )}
                                        <div className="flex flex-1 flex-col p-5">
                                            <h3 className={`text-xl font-black ${surfaceText}`}>{repo.name}</h3>
                                            <p className={`mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-6 ${mutedText}`}>{repo.description || 'Descrição não disponível.'}</p>
                                            <div className="mt-auto flex flex-wrap gap-2 pt-5">
                                                {repo.topics.slice(0, 4).map((topic) => (
                                                    <span key={topic} className={`rounded-full px-2.5 py-1 text-xs font-bold ${theme === 'light' ? 'bg-primary-100/50 text-primary-600' : 'bg-primary-400/10 text-primary-100'}`}>
                                                        {topic}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </button>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    ) : (
                        <div className={`surface-card rounded-xl px-6 py-10 text-center ${mutedText}`}>
                            Nenhum projeto está disponível no momento.
                        </div>
                    )}
                </section>

                <section id="experience" className="py-10" aria-labelledby="experience-title">
                    <div className="mb-9">
                        <p className={`section-kicker text-xs font-black ${accentText}`}>Competências técnicas</p>
                        <h2 id="experience-title" className="mt-2 text-3xl font-black sm:text-4xl">Experiência e habilidades</h2>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {skillGroups.map((group) => {
                            const Icon = group.icon;
                            return (
                                <article key={group.title} className={`surface-card rounded-xl p-5 ${theme === 'light' ? 'bg-white' : 'bg-dark-primary'}`}>
                                    <Icon size={24} className={accentText} aria-hidden="true" />
                                    <h3 className={`mt-4 text-lg font-black ${surfaceText}`}>{group.title}</h3>
                                    <ul className={`mt-4 space-y-2 text-sm ${mutedText}`}>
                                        {group.items.map((item) => (
                                            <li key={item} className="flex items-center gap-2">
                                                <span className="h-1.5 w-1.5 rounded-full bg-primary-400" aria-hidden="true" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            );
                        })}
                    </div>
                    <article className={`surface-card mt-4 grid gap-6 rounded-xl p-6 md:grid-cols-[1fr_1fr] ${theme === 'light' ? 'bg-primary-100/25' : 'bg-primary-400/5'}`}>
                        <div>
                            <div className="flex items-center gap-3">
                                <BriefcaseBusiness size={22} className={accentText} aria-hidden="true" />
                                <h3 className={`text-lg font-black ${surfaceText}`}>Atuação em desenvolvimento</h3>
                            </div>
                            <p className={`mt-3 text-sm leading-7 ${mutedText}`}>
                                Experiência profissional desde 2022 com desenvolvimento Front-end e Full-stack,
                                automações e integrações entre sistemas.
                            </p>
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <GraduationCap size={22} className={accentText} aria-hidden="true" />
                                <h3 className={`text-lg font-black ${surfaceText}`}>Formação</h3>
                            </div>
                            <p className={`mt-3 text-sm leading-7 ${mutedText}`}>
                                Formação em Análise e Desenvolvimento de Sistemas, com interesse em arquitetura de software,
                                engenharia de dados e inteligência artificial.
                            </p>
                        </div>
                    </article>
                </section>

                <section id="about" className="py-10" aria-labelledby="about-title">
                    <div className={`surface-card grid gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-[0.75fr_1.25fr] ${theme === 'light' ? 'bg-white' : 'bg-dark-primary'}`}>
                        <div>
                            <p className={`section-kicker text-xs font-black ${accentText}`}>Trajetória</p>
                            <h2 id="about-title" className="mt-2 text-3xl font-black">Sobre mim</h2>
                            <p className={`mt-4 text-sm leading-7 ${mutedText}`}>
                                Desenvolvedor de software com experiência em aplicações web, integrações e automação de processos.
                            </p>
                        </div>
                        <div className={`space-y-4 text-sm leading-7 ${mutedText}`}>
                            {user.profileDescription?.map((paragraph, index) => (
                                <p key={`${paragraph}-${index}`}>{paragraph}</p>
                            ))}
                            {!user.profileDescription?.length && (
                                <>
                                    <p>Atuo com desenvolvimento de software desde 2022, abrangendo aplicações Front-end e Full-stack.</p>
                                    <p>Minha trajetória inclui automações, integrações e soluções voltadas a problemas práticos, com atenção à organização do código e à manutenção das aplicações.</p>
                                </>
                            )}
                        </div>
                    </div>
                </section>

                <section id="contact" className="pb-20 pt-12" aria-labelledby="contact-title">
                    <div className={`contact-gradient rounded-2xl px-6 py-10 text-center sm:px-10 ${theme === 'light' ? 'text-white' : 'border border-primary-400/30 text-slate-100'}`}>
                        <p className={`section-kicker text-xs font-black ${theme === 'light' ? 'text-primary-100' : 'text-primary-100'}`}>Vamos conversar</p>
                        <h2 id="contact-title" className="mt-3 text-3xl font-black sm:text-4xl">Oportunidades e projetos</h2>
                        <p className={`mx-auto mt-4 max-w-2xl text-sm leading-7 ${theme === 'light' ? 'text-white/90' : 'text-slate-300'}`}>
                            Entre em contato pelos canais profissionais abaixo para conversar sobre oportunidades, colaborações e desenvolvimento de software.
                        </p>
                        <div className="mt-7 flex flex-wrap justify-center gap-3">
                            {user.profileLinkedin && (
                                <a href={user.profileLinkedin} target="_blank" rel="noopener noreferrer" className={`flex min-h-11 items-center gap-2 rounded-md px-5 py-3 text-sm font-black transition-transform hover:-translate-y-0.5 ${theme === 'light' ? 'bg-white text-primary-600' : 'bg-primary-100 text-dark-primary'}`}>
                                    <Linkedin size={18} aria-hidden="true" />
                                    LinkedIn
                                </a>
                            )}
                            {user.profileUrl && (
                                <a href={user.profileUrl} target="_blank" rel="noopener noreferrer" className={`flex min-h-11 items-center gap-2 rounded-md border px-5 py-3 text-sm font-black transition-transform hover:-translate-y-0.5 ${theme === 'light' ? 'border-white/50 text-white' : 'border-primary-100/30 text-primary-100'}`}>
                                    <Github size={18} aria-hidden="true" />
                                    GitHub
                                </a>
                            )}
                            {!user.profileLinkedin && !user.profileUrl && (
                                <span className="flex min-h-11 items-center gap-2 rounded-md border border-primary-100/30 px-5 py-3 text-sm font-black">
                                    <Mail size={18} aria-hidden="true" />
                                    Contato profissional
                                </span>
                            )}
                        </div>
                    </div>
                </section>
            </Container>

            {selectedRepo && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeModal();
                        }
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-dialog-title"
                        aria-describedby="project-dialog-description"
                        className={`relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl p-5 shadow-2xl sm:p-7 ${theme === 'light' ? 'bg-white text-slate-900' : 'bg-dark-primary text-slate-100'}`}
                    >
                        <button
                            ref={closeButtonRef}
                            type="button"
                            aria-label="Fechar detalhes do projeto"
                            onClick={closeModal}
                            className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full ${theme === 'light' ? 'bg-white text-slate-900 shadow-md' : 'bg-dark-primary text-white border border-primary-100/20'}`}
                        >
                            <X size={20} aria-hidden="true" />
                        </button>
                        <h2 id="project-dialog-title" className={`pr-10 text-2xl font-black ${surfaceText}`}>{selectedRepo.name}</h2>
                        {selectedRepo.previewImage && (
                            <img src={`/projects/${selectedRepo.previewImage}.png`} alt={`Captura de tela do projeto ${selectedRepo.name}`} className="mt-5 max-h-72 w-full rounded-lg border border-primary-500/10 object-cover" />
                        )}
                        <p id="project-dialog-description" className={`mt-5 text-sm leading-7 ${mutedText}`}>
                            {selectedRepo.description || 'Sem descrição disponível.'}
                        </p>
                        {selectedRepo.topics.length > 0 && (
                            <div className="mt-5">
                                <p className={`text-sm font-black ${surfaceText}`}>Tecnologias utilizadas</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {selectedRepo.topics.map((topic) => (
                                        <span key={topic} className={`rounded-full px-3 py-1.5 text-xs font-bold ${theme === 'light' ? 'bg-primary-100/50 text-primary-600' : 'bg-primary-400/10 text-primary-100'}`}>
                                            {topic}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                        <div className="mt-6 flex flex-wrap gap-3">
                            {selectedRepo.url && (
                                <a href={selectedRepo.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 rounded-md bg-primary-600 px-4 py-2.5 text-sm font-black text-white">
                                    Repositório
                                    <ExternalLink size={15} aria-hidden="true" />
                                </a>
                            )}
                            {selectedRepo.publishedUrl && (
                                <a href={selectedRepo.publishedUrl} target="_blank" rel="noopener noreferrer" className={`flex min-h-11 items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-black ${theme === 'light' ? 'border-primary-500/30 text-primary-600' : 'border-primary-100/25 text-primary-100'}`}>
                                    Visitar projeto
                                    <ExternalLink size={15} aria-hidden="true" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <ScrollToTopButton />
            <footer className={`border-t py-8 text-center text-sm ${theme === 'light' ? 'border-primary-500/10 bg-light-primary text-primary-600' : 'border-primary-100/10 bg-dark-primary text-primary-100'}`}>
                © {new Date().getFullYear()} {user.name || firstName}. Todos os direitos reservados.
            </footer>
        </div>
    );
}
