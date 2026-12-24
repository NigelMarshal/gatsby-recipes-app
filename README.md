<!-- AUTO-GENERATED-CONTENT:START (STARTER) -->
<p align="center">
  <a href="https://www.gatsbyjs.com">
    <img alt="Gatsby" src="https://www.gatsbyjs.com/Gatsby-Monogram.svg" width="60" />
  </a>
</p>
<h1 align="center">
  A recipe app powered by Gatsby and Contentful
</h1>


# What's happening here?

This is a recipe SPA created using Gatsby and pulling in data from Contentful using GraphQL. Users can view recipes by tags or the dedicated recipe page which loops through the data from Contenful. The browser checks that the contact form is complete and has a valid email address, and Formspree receives the message. The site is full responsive with images optimized using the Gatsby image plugin and react-helmet is used for SEO visibility

Live demo: https://nm-gatsby-recipes.netlify.app

# How do I run it?

You need Node 22 to 25 and an access token for the Content Delivery API of a Contentful space.

Clone this repo, `cd` into the cloned folder and run `npm install`

Put the token in two new files in that folder, `.env.development` (for `npm start`) and `.env.production` (for `npm run build`). Git ignores both:

```
CONTENTFUL_API_KEY=your-token
```

For your own space, change the `spaceId` in `gatsby-config.js` too. It needs a `Recipe` content type with `title`, `description` (long text), `image`, `prepTime`, `cookTime`, `servings`, `featured` and `content` (JSON with the lists `tags`, `ingredients`, `instructions` and `tools`).

Run `npm start` for the dev server at http://localhost:8000

Run `npm test` for the tests (Node 22.12 or newer, or 24). They need no token.

Run `npm run build` and then `npm run serve` for the built site at http://localhost:9000




<!-- AUTO-GENERATED-CONTENT:END -->
