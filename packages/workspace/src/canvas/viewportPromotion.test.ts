import { describe, expect, it } from "vitest";
import {
  nextViewportPromotion,
  type ViewportPromotion,
} from "./viewportPromotion.js";

function gesture(zooms: number[]): boolean[] {
  let promotion: ViewportPromotion | null = null;
  return zooms.map((zoom) => {
    promotion = nextViewportPromotion(promotion, true, zoom);
    return promotion?.held ?? false;
  });
}

describe("viewport promotion", () => {
  it("holds section layers while a gesture pans or zooms in", () => {
    expect(gesture([1, 1, 1])).toEqual([true, true, true]);
    expect(gesture([0.5, 2, 10])).toEqual([true, true, true]);
  });

  it("holds through a modest zoom out", () => {
    expect(gesture([2, 1.5, 1])).toEqual([true, true, true]);
  });

  it("releases once the gesture zooms below half its starting zoom", () => {
    expect(gesture([10, 6, 4.9, 1, 0.5])).toEqual([
      true,
      true,
      false,
      false,
      false,
    ]);
  });

  it("stays released when the same gesture zooms back in", () => {
    expect(gesture([10, 4, 10])).toEqual([true, false, false]);
  });

  it("measures the next gesture from its own starting zoom", () => {
    const released = nextViewportPromotion({ held: false, zoom: 10 }, true, 1);
    expect(released?.held).toBe(false);
    expect(nextViewportPromotion(released, false, 1)).toBeNull();
    expect(nextViewportPromotion(null, true, 1)).toEqual({
      held: true,
      zoom: 1,
    });
  });
});
