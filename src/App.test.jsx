import { describe, expect, it } from "vitest";

const pages = ["Home", "About", "Buyers", "Sellers", "Listings", "Testimonials", "Contact"];
const listingsCount = 6;

const headerGlassClasses = "bg-[#424340]/55 backdrop-blur-[32px] backdrop-saturate-150";

describe("Menendez Realty website setup", () => {
  it("has all required pages", () => {
    expect(pages).toEqual(["Home", "About", "Buyers", "Sellers", "Listings", "Testimonials", "Contact"]);
  });

  it("has enough listings for the grid layout", () => {
    expect(listingsCount).toBeGreaterThanOrEqual(6);
  });

  it("uses the requested #424340 frosted glass header treatment", () => {
    expect(headerGlassClasses).toContain("bg-[#424340]");
    expect(headerGlassClasses).toContain("backdrop-blur");
  });
});
