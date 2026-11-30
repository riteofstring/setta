import { describe, expect, it } from "vitest";
import { nextViewportPromotionZoom } from "./viewportPromotion.js";

function gesture(zooms: number[]): (number | null)[] {
  let anchoredZoom: number | null = null;
  return zooms.map((zoom) => {
    anchoredZoom = nextViewportPromotionZoom(anchoredZoom, true, zoom);
    return anchoredZoom;
  });
}

describe("viewport promotion", () => {
  it("anchors section layers at the zoom where a gesture starts", () => {
    expect(gesture([1, 1, 1])).toEqual([1, 1, 1]);
  });

  it("keeps the anchor while zooming in or modestly out", () => {
    expect(gesture([0.5, 2, 10])).toEqual([0.5, 0.5, 0.5]);
    expect(gesture([2, 1.5, 1])).toEqual([2, 2, 2]);
  });

  it("re-anchors each time the gesture falls below half its anchor", () => {
    expect(gesture([10, 6, 4.9, 3, 2.4, 0.5])).toEqual([
      10, 10, 4.9, 4.9, 2.4, 0.5,
    ]);
  });

  it("keeps the lower anchor when the same gesture zooms back in", () => {
    expect(gesture([10, 4, 10])).toEqual([10, 4, 4]);
  });

  it("forgets the anchor when the gesture ends", () => {
    expect(nextViewportPromotionZoom(4, false, 1)).toBeNull();
    expect(nextViewportPromotionZoom(null, true, 1)).toBe(1);
  });
});
