
import { TemplateStyle } from './types';

export const TEMPLATE_STYLES: { id: TemplateStyle; name: string; description: string; colors: string }[] = [
  {
    id: TemplateStyle.Traditional,
    name: 'Traditional',
    description: 'Classic Indian art, rich colors, and intricate patterns.',
    colors: 'from-red-500 via-orange-500 to-yellow-500'
  },
  {
    id: TemplateStyle.Cartoon,
    name: 'Cartoon',
    description: 'Cute & lovable Ganesha, playful and family-friendly.',
    colors: 'from-blue-400 via-teal-400 to-green-400'
  },
  {
    id: TemplateStyle.Modern3D,
    name: 'Modern 3D',
    description: 'Sleek, rendered look with dynamic lighting and textures.',
    colors: 'from-purple-500 via-pink-500 to-red-500'
  },
  {
    id: TemplateStyle.EcoFriendly,
    name: 'Eco-friendly',
    description: 'Natural clay, leaves, and flowers for an earthy feel.',
    colors: 'from-green-600 via-lime-500 to-yellow-400'
  },
  {
    id: TemplateStyle.Mandala,
    name: 'Mandala',
    description: 'Symmetrical, spiritual art with detailed, hypnotic designs.',
    colors: 'from-indigo-500 via-sky-500 to-cyan-400'
  },
];
