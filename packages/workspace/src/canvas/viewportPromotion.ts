const RELEASE_ZOOM_RATIO = 0.5;

export type ViewportPromotion = {
  held: boolean;
  zoom: number;
};

export function nextViewportPromotion(
  promotion: ViewportPromotion | null,
  interactionActive: boolean,
  zoom: number,
): ViewportPromotion | null {
  if (!interactionActive) {
    return null;
  }
  const started = promotion ?? { held: true, zoom };
  return {
    held: started.held && zoom >= started.zoom * RELEASE_ZOOM_RATIO,
    zoom: started.zoom,
  };
}
