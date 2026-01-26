import type { GatsbyConfig } from "gatsby";

const config: GatsbyConfig = {
  siteMetadata: {
    title: "Kyne Software - Ethereum Node Operations",
    description: "Professional Ethereum node operating services and consulting solutions. Building secure, reliable blockchain infrastructure.",
    siteUrl: "https://www.kyne.eu",
    author: "Oisín Kyne",
    keywords: ["ethereum", "blockchain", "node operations", "digital assets", "ethereum staking", "blockchain infrastructure"],
  },
  graphqlTypegen: true,
  plugins: [
    "gatsby-plugin-postcss",
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "images",
        path: `${__dirname}/src/images`,
      },
    },
  ],
};

export default config;
