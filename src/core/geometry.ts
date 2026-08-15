/**
 * Géométrie de la carte bancaire
 * Toutes les dimensions sont exprimées en pixels
 * (1 mm = 10 px)
 */

// Dimensions ISO 7810 ID-1
export const CARD_WIDTH = 856;
export const CARD_HEIGHT = 540;

// Position sur le canvas
export const CARD_X = 22;
export const CARD_Y = 40;

// Coins arrondis
export const CARD_RADIUS = 30;

// Taille du canvas Konva
export const STAGE_WIDTH = 900;
export const STAGE_HEIGHT = 620;

// Marges de sécurité (pour les futurs guides)
export const SAFE_MARGIN = 20;

// Facteur de conversion
export const PIXELS_PER_MM = 10;

// Zone de sécurité intérieure
export const SAFE_AREA_MARGIN = 20;