import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { expect, test, vi } from "vitest"
import RecipesList from "../src/components/RecipesList"

vi.mock("gatsby", () => ({
  Link: ({ to, children }) => React.createElement("a", { href: to }, children),
}))
vi.mock("gatsby-plugin-image", () => ({
  GatsbyImage: () => null,
  getImage: () => null,
}))

// Gatsby picks the address of a recipe page. The link must use that one, not make its own.
test.each([
  ["Grandma's Apple Pie", "/grandma-s-apple-pie/"],
  ["McRib Burger", "/mc-rib-burger/"],
])("the link of %s goes to its page", (title, gatsbyPath) => {
  const html = renderToStaticMarkup(
    React.createElement(RecipesList, {
      recipes: [{ id: "1", title, gatsbyPath, prepTime: 5, cookTime: 10 }],
    }),
  )
  expect(html).toContain(`href="${gatsbyPath}"`)
})
