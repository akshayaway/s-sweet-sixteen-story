import photo1 from '@/assets/silver_photo_1.jpg.asset.json';
import photo2 from '@/assets/silver_photo_2.jpg.asset.json';
import photo3 from '@/assets/silver_photo_3.jpg.asset.json';
import photo4 from '@/assets/silver_photo_4.jpg.asset.json';
import photo5 from '@/assets/silver_photo_5.jpg.asset.json';
import photo6 from '@/assets/silver_photo_6.jpg.asset.json';
// Replace URLs here to personalize the film. Empty slots use the procedural storybook art.
export const storyAssets: {
  characterModel: string | null;
  environmentModel: string | null;
  photos: Array<{ url: string; caption: string }>;
  audio: { playful: string; emotional: string; celebration: string };
} = {
  characterModel: null,
  environmentModel: null,
  photos: [{ url: photo1.url, caption: 'Golden afternoon' }, { url: photo2.url, caption: 'That smile' }, { url: photo3.url, caption: 'Simply Silver' }, { url: photo4.url, caption: 'Grace, quietly' }, { url: photo5.url, caption: 'Birthday queen' }, { url: photo6.url, caption: 'Crowned & glowing' }],
  audio: { playful: '', emotional: '', celebration: '' },
};
export const palette = {
  sky: '#f0eaf4', night: '#171522', nature: '#e6eeed', celebration: '#262032',
  lavender: '#b8a1d2', leaf: '#c9b7df', leafLight: '#e0cdef', leafDark: '#aa8cc4',
  grass: '#c9d0bd', earth: '#b8a3c8', ivory: '#fbf4e9', paper: '#fffaf0',
  gold: '#dcb874', silver: '#dddde9', pink: '#e2a7b8', skin: '#ecc4a4',
  hair: '#37303d', ink: '#393046', green: '#8cb7a0', water: '#8bc6ce',
};
