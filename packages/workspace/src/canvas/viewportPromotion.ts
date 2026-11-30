const REANCHOR_ZOOM_RATIO = 0.5;

export function nextViewportPromotionZoom(
  anchoredZoom: number | null,
  interactionActive: boolean,
  zoom: number,
): number | null {
  if (!interactionActive) {
    return null;
  }
  if (anchoredZoom === null || zoom < anchoredZoom * REANCHOR_ZOOM_RATIO) {
    return zoom;
  }
  return anchoredZoom;
}
