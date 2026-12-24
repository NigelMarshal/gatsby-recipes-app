import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { expect, test, vi } from "vitest"
import { createPages } from "../gatsby-node"
import RecipePage from "../src/pages/{ContentfulRecipe.title}"
import setupTags from "../src/utils/setupTags"

vi.mock("gatsby", () => ({
  Link: ({ to, children }) => React.createElement("a", { href: to }, children),
  graphql: () => null,
}))
vi.mock("gatsby-plugin-image", () => ({
  GatsbyImage: () => null,
  getImage: () => null,
}))
vi.mock("../src/components/Layout", () => ({
  default: ({ children }) => children,
}))
vi.mock("../src/components/SEO", () => ({ default: () => null }))

const withTags = { content: { tags: ["beef", "Main Dish"] } }
const withoutTags = { content: { tags: null } }

test("the build makes the tag pages of the other recipes", async () => {
  const createPage = vi.fn()
  await createPages({
    graphql: async () => ({
      data: { allContentfulRecipe: { nodes: [withoutTags, withTags] } },
    }),
    actions: { createPage },
  })
  expect(createPage.mock.calls.map(([page]) => page.path)).toEqual([
    "/tags/beef",
    "/tags/main-dish",
  ])
})

test("the build stops with the error Contentful gave", async () => {
  const error = new Error("Cannot query field tags")
  await expect(
    createPages({
      graphql: async () => ({ errors: [error] }),
      actions: { createPage: vi.fn() },
    }),
  ).rejects.toThrow("Cannot query field tags")
})

test("the tag list counts the other recipes", () => {
  expect(setupTags([withoutTags, withTags])).toEqual([
    ["beef", 1],
    ["Main Dish", 1],
  ])
})

test("the recipe page leaves out the tags line", () => {
  const contentfulRecipe = {
    title: "Plain Toast",
    description: { description: "Bread, but warm" },
    content: {
      tags: null,
      ingredients: ["bread"],
      instructions: [],
      tools: [],
    },
  }
  const html = renderToStaticMarkup(
    React.createElement(RecipePage, { data: { contentfulRecipe } }),
  )
  expect(html).toContain("Plain Toast")
  expect(html).not.toContain("Tags:")
})
