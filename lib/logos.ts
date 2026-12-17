/**
 * Every company logo shown on the landing page, in one place. To add a logo,
 * drop the file in public/logos/ and add an entry here; to swap a logo, replace
 * the file (or point `src` at the new one) and update `width`/`height`.
 * Copy that changes per locale (sector, city) stays in the dictionaries, which
 * reference logos by id.
 *
 * `name` doubles as the alt text (a brand name reads the same in every locale).
 * `width`/`height` are the file's intrinsic size: <CompanyLogo/> derives the
 * aspect ratio from them, so there is no layout shift and nothing is stretched.
 * Prefer SVG; for PNG supply at least 3× the largest rendered size (retina).
 */
export const LOGOS = {
  ferrarelle: {
    name: 'Ferrarelle',
    // PNG from the partner (Logo Ferrarelle Società Benefit.png), cropped to the artwork.
    src: '/logos/ferrarelle-logo.png',
    width: 900,
    height: 217,
  },
  volvo: {
    name: 'Volvo Car Italia',
    // Vector, Volvo Spread Word Mark 2025 (black) from the partner's Illustrator file.
    src: '/logos/volvo-logo.svg',
    width: 524,
    height: 46,
  },
  fileni: {
    name: 'Fileni',
    // Vector, from the partner's RGB PDF (Fileni Logo RGB positivo.pdf), cropped to the artwork.
    src: '/logos/fileni-logo.svg',
    width: 123,
    height: 47,
  },
  mpm: {
    name: 'MPM',
    src: '/logos/mpm-logo.png',
    width: 1688,
    height: 595,
  },
  cosmopolitan: {
    name: 'Cosmopolitan Business Hotel',
    // Vector, converted from the original Illustrator file (Cosmopolitan_Logo.ps is a PDF).
    src: '/logos/cosmopolitan-logo.svg',
    width: 268,
    height: 136,
  },
  deltaMotors: {
    name: 'Delta Motors',
    // Vector, page 2 (black, horizontal) of the sponsor's Illustrator PDF, cropped to the artwork.
    src: '/logos/delta-motors-logo.svg',
    width: 646,
    height: 175,
  },
} as const satisfies Record<string, CompanyLogoAsset>;

export interface CompanyLogoAsset {
  name: string;
  src: string;
  width: number;
  height: number;
}

export type LogoId = keyof typeof LOGOS;
