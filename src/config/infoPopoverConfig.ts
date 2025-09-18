export interface InfoPopoverConfig {
  id: string;
  className: string;
  position: 'left-start' | 'right-start' | 'top-start' | 'bottom-start';
  ariaLabel: string;
  content: string;
}

export const infoPopoverData: InfoPopoverConfig[] = [
  {
    id: 'marine-species-biodiversity',
    className: 'absolute top-[90vh] right-10 z-[99999]',
    position: 'left-start',
    ariaLabel: 'Marine species coral reef information',
    content: '25% of marine species depend on coral reefs at some point in their life cycle, making them one of the most biodiverse ecosystems on Earth.'
  },
  {
    id: 'coral-bleaching-2024',
    className: 'absolute top-[150vh] left-20 z-[99999]',
    position: 'right-start',
    ariaLabel: 'Marine species coral reef information',
    content: 'Coral lose their colour (bleach) when they experience heat stress. 84% of the world\'s coral reefs have experienced bleaching-level heat stress in 2024. The worst on record'
  },
  {
    id: 'salvador-dali-coral',
    className: 'absolute bottom-[100vh] right-40 z-[99999]',
    position: 'left-start',
    ariaLabel: 'Marine species coral reef information',
    content: 'The coral used here is called the \'Salvador Dali coral\', only found in Gorontalo, Indonesia. It\'s inspired from his 1929 painting, \'The Enigma of Desire\'.'
  },
  {
    id: 'coral-bleaching-duplicate',
    className: 'absolute bottom-90 left-10 z-[99999]',
    position: 'right-start',
    ariaLabel: 'Marine species coral reef information',
    content: 'Coral lose their colour (bleach) when they experience heat stress. 84% of the world\'s coral reefs have experienced bleaching-level heat stress in 2024. The worst on record'
  }
];
