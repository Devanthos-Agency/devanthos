import type { Lang } from '@/i18n';

export interface Author {
    id: string;
    name: string;
    role: Record<Lang, string>;
    bio: Record<Lang, string>;
    avatar: string;
    social?: {
        linkedin?: string;
        github?: string;
        instagram?: string;
    };
}

export const authors: Author[] = [
    {
        id: 'devanthos-team',
        name: 'Devanthos Team',
        role: { es: 'Equipo de Desarrollo & Marketing', en: 'Development & Marketing Team', pt: 'Equipe de Desenvolvimento & Marketing' },
        bio: {
            es: 'Somos un equipo multidisciplinario de desarrolladores, diseñadores y especialistas en marketing digital. Creamos contenido basado en nuestra experiencia real desarrollando proyectos para empresas de toda Latinoamérica.',
            en: 'We are a multidisciplinary team of developers, designers and digital marketing specialists. We write content based on our real experience building projects for companies across Latin America.',
            pt: 'Somos uma equipe multidisciplinar de desenvolvedores, designers e especialistas em marketing digital. Criamos conteúdo com base na nossa experiência real desenvolvendo projetos para empresas de toda a América Latina.',
        },
        avatar: 'https://avatars.githubusercontent.com/u/85465719?v=4',
        social: {
            instagram: 'https://www.instagram.com/devanthos',
        },
    },
];

export function getAuthorById(id: string): Author | undefined {
    return authors.find((a) => a.id === id);
}

export function getAuthorByName(name: string): Author | undefined {
    return authors.find((a) => a.name === name);
}
