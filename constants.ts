import { Post } from './types';

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: 'Visita Pastoral de Sua Beatitude ao Rio de Janeiro',
    excerpt: 'Uma celebração histórica marcou a chegada do Patriarca à nossa comunidade, reunindo fiéis de todo o estado.',
    category: 'Notícia',
    date: '14 de Outubro, 2023',
    imageUrl: 'https://picsum.photos/id/1029/800/600',
    author: 'Secretaria do Vicariato'
  },
  {
    id: '2',
    title: 'O Jejum da Natividade: Significado Espiritual',
    excerpt: 'Entenda a importância teológica e as práticas recomendadas para o período de preparação para o Natal.',
    category: 'Homilia',
    date: '15 de Novembro, 2023',
    imageUrl: 'https://picsum.photos/id/366/800/600',
    author: 'Pe. André'
  },
  {
    id: '3',
    title: 'Reforma da Iconostase da Catedral Concluída',
    excerpt: 'Após meses de restauração, os ícones sagrados retornam ao seu lugar de honra.',
    category: 'Notícia',
    date: '02 de Dezembro, 2023',
    imageUrl: 'https://picsum.photos/id/217/800/600',
    author: 'Conselho Paroquial'
  },
  {
    id: '4',
    title: 'Domingo da Ortodoxia: A Vitória dos Ícones',
    excerpt: 'Reflexão sobre o triunfo da verdadeira fé e a restauração da veneração das sagradas imagens.',
    category: 'Homilia',
    date: '24 de Março, 2024',
    imageUrl: 'https://picsum.photos/id/452/800/600',
    author: 'D. Teodoro'
  }
];

export const APP_NAME = "Vicariato Ortodoxo Antioquino";
export const SUBTITLE = "Rio de Janeiro";