// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import Icons from "unplugin-icons/vite";

const formatMarkdownImages = () => {
  /**
   * @param {any} node
   */
  const visit = (node) => {
    // Only turn an image into a figure when it occupies its own paragraph.
    if (
      node?.tagName === "p" &&
      node.children.length === 1 &&
      node.children[0].tagName === "img"
    ) {
      const { title, alt } = node.children[0].properties;
      const caption = title?.trim() || alt?.trim();
      if (caption) {
        node.tagName = "figure";
        node.children.push({
          type: "element",
          tagName: "figcaption",
          properties: {},
          children: [{ type: "text", value: caption }],
        });
      }
    }

    if (node?.type === "element" && node.tagName === "img") {
      const src = node.properties?.src;

      if (typeof src === "string" && src.startsWith(".")) {
        node.properties.format = "webp";
      }
    }

    if (Array.isArray(node?.children)) {
      node.children.forEach(visit);
    }
  };

  /**
   * @param {any} tree
   */
  return (tree) => {
    visit(tree);
  };
};

const demoteMarkdownHeadings = () => {
  /**
   * @param {any} node
   */
  const visit = (node) => {
    if (node?.type === "element" && /^h[1-5]$/.test(node.tagName)) {
      const level = Number(node.tagName.slice(1));

      node.tagName = `h${level + 1}`;
    }

    if (Array.isArray(node?.children)) {
      node.children.forEach(visit);
    }
  };

  /**
   * @param {any} tree
   */
  return (tree) => {
    visit(tree);
  };
};

const externalMarkdownLinks = () => {
  /**
   * @param {string} href
   */
  const isExternalHref = (href) =>
    /^(https?:)?\/\//.test(href) || href.startsWith("mailto:");

  /**
   * @param {any} node
   */
  const visit = (node) => {
    if (node?.type === "element" && node.tagName === "a") {
      const href = node.properties?.href;

      if (typeof href === "string" && isExternalHref(href)) {
        node.properties.target = "_blank";
        node.properties.rel = "noreferrer";
      }
    }

    if (Array.isArray(node?.children)) {
      node.children.forEach(visit);
    }
  };

  /**
   * @param {any} tree
   */
  return (tree) => {
    visit(tree);
  };
};

// https://astro.build/config
export default defineConfig({
  site: "https://yorukot.me",
  adapter: cloudflare({
    imageService: "compile",
    prerenderEnvironment: "node",
  }),
  markdown: {
    rehypePlugins: [
      demoteMarkdownHeadings,
      formatMarkdownImages,
      externalMarkdownLinks,
    ],
  },
  vite: {
    plugins: [
      tailwindcss(),
      Icons({
        compiler: "astro",
      }),
    ],
  },
});
