import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { CookiesProvider } from "react-cookie";
import Hero from "../home/Hero";

jest.mock(
  "react-router-dom",
  () => ({
    Link: ({ to, children }) => <a href={to}>{children}</a>,
  }),
  { virtual: true },
);

describe("Hero Component", () => {
  test("renders hero image", () => {
    render(
      <CookiesProvider>
        <Hero />
      </CookiesProvider>,
    );
    const heroImage = screen.getByAltText("Hero Image");
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "media/images/homeHero.png");
  });
});
