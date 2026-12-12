import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { techStack } from "../data/portfolio";
import TechStackSection from "./TechStackSection";

describe("TechStackSection", () => {
  it.each(techStack)(
    "renders the technologies for $category from data",
    ({ category, technologies, secondaryTechnologies }) => {
      render(<TechStackSection />);

      const categoryElement = screen
        .getByText(category)
        .closest(".tech-stack-category");
      const expectedTechnologies = [
        ...technologies,
        ...(secondaryTechnologies ?? []),
      ];

      expect(categoryElement?.querySelectorAll(".tech-stack-tag")).toHaveLength(
        expectedTechnologies.length,
      );
      expectedTechnologies.forEach((technology) => {
        expect(categoryElement).toContainElement(screen.getByText(technology));
      });
    },
  );

  it.each(
    techStack.flatMap(({ category, secondaryTechnologies }) =>
      secondaryTechnologies ? [{ category, secondaryTechnologies }] : [],
    ),
  )(
    "renders secondary technologies under the $category subtitle",
    ({ category, secondaryTechnologies }) => {
      render(<TechStackSection />);

      const categoryElement = screen
        .getByText(category)
        .closest(".tech-stack-category");
      const secondaryCategory = categoryElement?.querySelector(
        ".tech-stack-subcategory",
      );

      expect(secondaryCategory).toHaveTextContent("Secondary skill");
      secondaryTechnologies.forEach((technology) => {
        expect(secondaryCategory).toContainElement(
          screen.getByText(technology),
        );
      });
    },
  );
});
