import { defineConfig } from "vitepress";
import typedocSidebar from "../api/typedoc-sidebar.json" with { type: "json" };

export default defineConfig({
  title       : "Galavi",
  description : "WebGPU visualization library for shared-state scientific viewers",
  base        : "/galavi-docs/",
  cleanUrls   : true,
  lastUpdated : true,

  head: [
    ["link", { rel: "icon", href: "/galavi-docs/favicon.svg", type: "image/svg+xml" }],
  ],

  themeConfig: {
    nav: [
      { text: "Guide",    link: "/guide/getting-started" },
      { text: "Design",   link: "/guide/design" },
      { text: "Plugins",  link: "/guide/plugins" },
      { text: "API",      link: "/api/" },
      { text: "Examples", link: "https://i-z-j.github.io/galavi-examples/" },
    ],

    sidebar: {
      "/guide/": [
        {
          text: "Introduction",
          items: [
            { text: "Getting Started",     link: "/guide/getting-started" },
            { text: "Design Philosophy",   link: "/guide/design" },
            { text: "Architecture Notes",  link: "/guide/architecture" },
          ],
        },
        {
          text: "Extending Galavi",
          items: [
            { text: "Plugin Development", link: "/guide/plugins" },
          ],
        },
      ],
      "/api/": [
        {
          text: "Overview",
          items: [{ text: "Index", link: "/api/" }],
        },
        ...typedocSidebar,
      ],
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/i-z-j/galavi" },
    ],

    footer: {
      message: "Released under the GPL-3.0 License.",
      copyright: "Copyright © 2026-present Zi-Jian Yi (伊子健)",
    },

    search: {
      provider: "local",
    },

    editLink: {
      pattern : "https://github.com/i-z-j/galavi-docs/edit/main/:path",
      text    : "Edit this page on GitHub",
    },
  },
});
