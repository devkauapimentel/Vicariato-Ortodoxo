import React from 'react';

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  category: 'Notícia' | 'Homilia' | 'Evento';
  date: string;
  imageUrl: string;
  author: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType; // Icon component type
}