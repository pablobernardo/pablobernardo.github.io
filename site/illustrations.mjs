// Trusted, inline artwork for the Neon Arcade visual theme.
export const artwork = {
  "screen": "<svg class=\"arcade-screen\" viewBox=\"0 0 320 148\" aria-hidden=\"true\" focusable=\"false\">\n        <defs>\n          <linearGradient id=\"neon-signal\">\n            <stop stop-color=\"#60efff\"/>\n            <stop offset=\"50%\" stop-color=\"#c6a1ff\"/>\n            <stop offset=\"100%\" stop-color=\"#ff73bc\"/>\n          </linearGradient>\n          <pattern id=\"pixel-grid\" width=\"12\" height=\"12\" patternUnits=\"userSpaceOnUse\"><path d=\"M12 .5H.5V12\" fill=\"none\" stroke=\"#1c3251\"/></pattern>\n          <pattern id=\"scan-lines\" width=\"4\" height=\"4\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 .5h4\" stroke=\"#060b16\" opacity=\".28\"/></pattern>\n        </defs>\n        <rect width=\"320\" height=\"148\" fill=\"#0c1425\"/>\n        <rect x=\"12\" y=\"12\" width=\"296\" height=\"124\" fill=\"url(#pixel-grid)\"/>\n        <path d=\"M106 47H73V31H49m57 66H79v19H42m172-65h24V32h39m-63 63h30v20h24m-103 10v12\" fill=\"none\" stroke=\"#4c739c\" stroke-width=\"2\"/>\n        <path d=\"M42 27h8v8h-8zm-8 85h8v8h-8z\" fill=\"#60efff\"/>\n        <path d=\"M277 28h8v8h-8zm-9 83h8v8h-8z\" fill=\"#ff73bc\"/>\n        <path d=\"M161 135h8v8h-8z\" fill=\"#ffe973\"/>\n        <path d=\"M111 22h100v8h8v88h-8v8H111v-8h-8V30h8z\" fill=\"#060b16\" transform=\"translate(5 6)\"/>\n        <path d=\"M111 22h100v8h8v88h-8v8H111v-8h-8V30h8z\" fill=\"#30234e\" stroke=\"#c6a1ff\" stroke-width=\"2\"/>\n        <path d=\"M112 40h98v68h-98z\" fill=\"#15132a\"/>\n        <path d=\"M127 32h5m5 0h5m5 0h5m-14 84h46\" stroke=\"#7aa9dc\" stroke-width=\"2\"/>\n        <path d=\"M137 58h6v6h-6zm-6 6h6v6h-6zm-6 6h6v6h-6zm6 6h6v6h-6zm6 6h6v6h-6zm36-30h6v12h-6zm-6 12h6v12h-6zm-6 12h6v12h-6zm-6 12h6v8h-6zm31-30h6v6h-6zm6 6h6v6h-6zm6 6h6v6h-6zm-6 6h6v6h-6zm-6 6h6v6h-6z\" fill=\"url(#neon-signal)\"/>\n        <rect width=\"320\" height=\"148\" fill=\"url(#scan-lines)\"/>\n      </svg>",
  "note": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\" focusable=\"false\">\n      <path d=\"M10 13a4 4 0 0 0 5.66 0l3-3A4 4 0 0 0 13 4.34l-1.5 1.5m2.5 5.16a4 4 0 0 0-5.66 0l-3 3A4 4 0 0 0 11 19.66l1.5-1.5\"/>\n    </svg>",
  "workflow": {
    "idea": "<svg viewBox=\"0 0 10 10\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 0h4v1h1v1h1v3H8v1H7v2H3V6H2V5H1V2h1V1h1zM4 9h2v1H4z\"/></svg>",
    "discuss": "<svg viewBox=\"0 0 10 10\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M2 1h6v1h1v5H5v1H4v1H3V7H1V2h1zM3 3h1v2H3zm3 0h1v2H6z\"/></svg>",
    "build": "<svg viewBox=\"0 0 10 10\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M1 1h8v3H1zM0 5h4v4H0zM5 5h5v4H5z\"/></svg>",
    "test": "<svg viewBox=\"0 0 10 10\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M8 1h2v2H8v2H6v2H4v2H2V7H0V5h2v2h2V5h2V3h2z\"/></svg>",
    "enjoy": "<svg viewBox=\"0 0 10 10\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 0h2v3h1v1h3v2H7v1H6v3H4V7H3V6H0V4h3V3h1z\"/></svg>"
  },
  "skills": {
    "backend": {
      "marquee": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" focusable=\"false\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/></svg>",
      "emblem": "<svg class=\"skill-detail-emblem\" viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\">\n                <g><path fill=\"#48dcff\" d=\"M4 1h8v1h2v2h1v9h-1v2H2v-2H1V4h1V2h2z\"/><path fill=\"#17487d\" d=\"M2 5h12v2H2zm0 4h12v2H2z\"/><path fill=\"#c7fd83\" d=\"M11 7h2v1h-2zm0 4h2v1h-2z\"/><path fill=\"#d2fbff\" d=\"M4 2h8v2H4z\"/></g>\n              </svg>"
    },
    "web": {
      "marquee": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" focusable=\"false\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18m-12 0v11m3-7h5m-5 3h3\"/></svg>",
      "emblem": "<svg class=\"skill-detail-emblem\" viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\">\n                <g><path fill=\"#ff83cf\" d=\"M1 2h14v12H1z\"/><path fill=\"#331b45\" d=\"M2 6h12v7H2z\"/><path fill=\"#fff099\" d=\"M3 3h1v2H3zm2 0h1v2H5z\"/><path fill=\"#ffac69\" d=\"M3 7h4v5H3z\"/><path fill=\"#9eeeff\" d=\"M8 7h5v2H8zm0 3h4v1H8z\"/></g>\n              </svg>"
    },
    "systems": {
      "marquee": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" focusable=\"false\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"6\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"6\" rx=\"1\"/><path d=\"M6 7h2m-2 10h2m7-10h3m-3 10h3\"/></svg>",
      "emblem": "<svg class=\"skill-detail-emblem\" viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\">\n                <g><path fill=\"#acfa77\" d=\"M2 1h12v6H2zm0 8h12v6H2z\"/><path fill=\"#244c45\" d=\"M3 2h10v4H3zm0 8h10v4H3z\"/><path fill=\"#77ffdb\" d=\"M4 3h2v2H4zm0 8h2v2H4z\"/><path fill=\"#fff099\" d=\"M10 3h2v2h-2zm0 8h2v2h-2z\"/></g>\n              </svg>"
    },
    "terminal": {
      "marquee": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" focusable=\"false\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"m7 9 3 3-3 3m6 0h4\"/></svg>",
      "emblem": "<svg class=\"skill-detail-emblem\" viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\">\n                <g><path fill=\"#ffad6e\" d=\"M1 2h14v12H1z\"/><path fill=\"#332128\" d=\"M2 5h12v8H2z\"/><path fill=\"#fff096\" d=\"M3 6h2v1h1v1h1v2H6v1H5v1H3v-2h1V9h1V8H4V7H3z\"/><path fill=\"#9bffd7\" d=\"M8 11h4v1H8z\"/><path fill=\"#fff1d2\" d=\"M3 3h2v1H3z\"/></g>\n              </svg>"
    },
    "checks": {
      "marquee": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" focusable=\"false\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"m8 12 3 3 5-6\"/></svg>",
      "emblem": "<svg class=\"skill-detail-emblem\" viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\">\n                <g><path fill=\"#ffcf63\" d=\"M2 2h12v13H2z\"/><path fill=\"#fff0b0\" d=\"M3 4h10v10H3z\"/><path fill=\"#9c65e5\" d=\"M5 1h6v4H5z\"/><path fill=\"#287c67\" d=\"M10 6h2v2h-1v1h-1v1H9v2H7v-1H6v-1H5V8h2v1h1V8h1V7h1z\"/></g>\n              </svg>"
    },
    "ai": {
      "marquee": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" focusable=\"false\"><path d=\"m11 3 2.4 5.6L19 11l-5.6 2.4L11 19l-2.4-5.6L3 11l5.6-2.4L11 3Zm7 14h5m-2.5-2.5v5\"/></svg>",
      "emblem": "<svg class=\"skill-detail-emblem\" viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\">\n                <g><path fill=\"#b68aff\" d=\"M7 6h8v7h-2v2h-1v-1h-1v-1H7z\"/><path fill=\"#91efff\" d=\"M1 2h9v7H5v1H4v1H3V9H1z\"/><path fill=\"#343055\" d=\"M3 5h1v1H3zm2 0h1v1H5zm2 0h1v1H7zm3 5h3v1h-3z\"/><path fill=\"#fff194\" d=\"M12 1h1v1h2v1h-2v2h-1V3h-1V2h1z\"/></g>\n              </svg>"
    }
  },
  "tools": {
    "php": {
      "color": "#b6a8ff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M1 3h14v10H1zM2 5v7h12V5z\"/><path d=\"M4 6h2v2H4zm2 2h2v2H6zm-2 2h2v1H4zm5 0h3v1H9z\"/></svg>"
    },
    "laravel": {
      "color": "#ff8291",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M2 2h5v5h5v5H7v2H2zM3 3v10h3V8h5V8H6V3z\"/><path d=\"M10 3h4v4h-1V4h-3zm2 6h2v2h-2z\"/></svg>"
    },
    "mysql": {
      "color": "#72d4ff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 3h6v1h2v1h1v2h2v1h-3v2h-2v1h-1v2H7v-2H5v-1H4V9H3v2H1V8h2V6h1z\"/><path fill=\"var(--screen)\" d=\"M10 5h1v1h-1z\"/></svg>"
    },
    "postgresql": {
      "color": "#91b9ff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 2h10v1h2v7h-3V8h-1v5h-1v2H7v-2h2v-3H6V8H5v2H1V3h2z\"/><path fill=\"var(--screen)\" d=\"M5 5h2v2H5zm4 0h2v2H9z\"/></svg>"
    },
    "redis": {
      "color": "#ff8291",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6 2h4v1h3v1h2v2h-2v1h-3v1H6V7H3V6H1V4h2V3h3zM1 7h2v1h3v1h4V8h3V7h2v2h-2v1h-3v1H6v-1H3V9H1zm0 3h2v1h3v1h4v-1h3v-1h2v2h-2v1h-3v1H6v-1H3v-1H1z\"/></svg>"
    },
    "sql-server": {
      "color": "#ffba81",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M1 2h14v5H1zm1 1v3h12V3zM1 9h14v5H1zm1 1v3h12v-3z\"/><path d=\"M3 4h2v1H3zm0 7h2v1H3zm5-7h4v1H8zm0 7h4v1H8z\"/></svg>"
    },
    "filament-php": {
      "color": "#ffe973",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M2 2h12v3H6v3h5v3H6v3H2z\"/></svg>"
    },
    "typescript": {
      "color": "#70adff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M1 1h14v14H1zM3 5h5v1H6v6H5V6H3zm6 0h4v1h-3v2h3v4H9v-1h3V9H9z\"/></svg>"
    },
    "react": {
      "color": "#60efff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><g fill=\"none\" stroke=\"currentColor\"><ellipse cx=\"8\" cy=\"8\" rx=\"7\" ry=\"3\"/><ellipse cx=\"8\" cy=\"8\" rx=\"7\" ry=\"3\" transform=\"rotate(60 8 8)\"/><ellipse cx=\"8\" cy=\"8\" rx=\"7\" ry=\"3\" transform=\"rotate(120 8 8)\"/></g><path d=\"M7 7h2v2H7z\"/></svg>"
    },
    "wordpress": {
      "color": "#8ecfff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M5 1h6v1h2v2h2v8h-2v2h-2v1H5v-1H3v-2H1V4h2V2h2zm-2 4h1v3h1v3h2V8h2v3h2V8h1V5h-1v3h-1V6H8v2H7v2H6V7H5V5z\"/></svg>"
    },
    "woocommerce": {
      "color": "#c6a1ff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M1 2h14v10h-4v3l-3-3H1zm2 3h1v2h1v2h1V7h1V6h2v3h1V7h1V5h2v2h-1v2h-1v2H9V9H8V8H7v2H5V9H4V7H3z\"/></svg>"
    },
    "docker": {
      "color": "#72d4ff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M1 7h10V5h2v2h3v2h-2v2h-2v2H3v-1H2v-2H1zm3-3h2v2H4zm3 0h2v2H7zm0-3h2v2H7z\"/></svg>"
    },
    "proxmox": {
      "color": "#ffab69",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M1 2h4v2h2v2h2V4h2V2h4v2h-2v2h-2v4h2v2h2v2h-4v-2H9v-2H7v2H5v2H1v-2h2v-2h2V6H3V4H1z\"/></svg>"
    },
    "nginx": {
      "color": "#a6fa65",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M6 1h4v1h2v1h2v2h1v6h-1v2h-2v1h-2v1H6v-1H4v-1H2v-2H1V5h1V3h2V2h2zm-2 4v6h2V8h1v1h1v1h1v1h2V5H9v3H8V7H7V6H6V5z\"/></svg>"
    },
    "apache": {
      "color": "#ff82a6",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M13 1h2v4h-1v2h-2v2h-2v2H8v2H5v2H2v-2h2v-2h2V9h2V7h2V5h2V3h1z\"/><path fill=\"#ffe973\" d=\"M9 10h3v1H9zM11 8h3v1h-3z\"/></svg>"
    },
    "python": {
      "color": "#79c5ff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 1h7v1h1v5H5v3H1V5h3zm2 2v1h1V3z\" fill-rule=\"evenodd\"/><path d=\"M12 5h3v6h-3v4H5v-1H4V9h7V5zm-3 7v1h1v-1z\" fill=\"#ffe973\" fill-rule=\"evenodd\"/></svg>"
    },
    "bash": {
      "color": "#a6fa65",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M5 1h7v1h2v2h1v9h-3v2H4v-2H1V4h2V2h2zm-2 4v7h10V5zm2 1h1v1h1v1h1v1H7v1H5V9h1V8H5zm4 4h3v1H9z\"/></svg>"
    },
    "pest": {
      "color": "#ff8291",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M4 1h2v2h4V1h2v4h2v2h2v2h-2v2h1v2h-2v-1h-2v2H5v-2H3v1H1v-2h1V9H0V7h2V5h2zm1 6v2h2V7zm4 0v2h2V7z\"/></svg>"
    },
    "jest": {
      "color": "#adbdff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M5 1h6v2H9v3h1v2h2v2h2v4H2v-4h2V8h2V6h1V3H5zm-1 10v1h8v-1z\"/><path fill=\"#ff8291\" d=\"M7 8h2v2H7z\"/></svg>"
    },
    "github-actions": {
      "color": "#82ccff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M1 1h5v5H1zm1 1v3h3V2zm8 7h5v5h-5zm1 1v3h3v-3z\"/><path d=\"M3 6h1v3h1v2h5v1H4v-2H3zM7 2h7v1H7zm4 2h3v1h-3z\"/></svg>"
    },
    "pi-agent": {
      "color": "#c6a1ff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M2 4h2V3h11v2h-3v6h1v2h2v1h-4v-1h-1V5H6v6H5v3H2v-2h2V5H2z\"/></svg>"
    },
    "gentle-shell": {
      "color": "#ff82a6",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\">\n                        <path fill=\"#a6fa65\" d=\"M8 8h2v3H9v2H8v2H6v-2h1v-2h1zM2 9h3v1h2v2H4v-1H2zm8 3h1v-1h3v2h-2v1h-2z\"/>\n                        <path d=\"M6 1h5v1h2v2h1v3h-1v2h-2v1H7V9H5V8H4V6H3V4h1V2h2z\"/>\n                        <path fill=\"#ffd2df\" d=\"M6 3h5v1h1v3h-2v1H7V7H6V5h2v2h2V5H9V4H6z\"/>\n                      </svg>"
    },
    "gentle-ai": {
      "color": "#82ccff",
      "svg": "<svg viewBox=\"0 0 16 16\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" focusable=\"false\">\n                        <path fill=\"#ffb6b0\" d=\"M5 2h2v1h1v1h1V3h1V2h2v1h2v2h1v5h-1v2h-2v2h-2v-1H9v-1H8v1H7v1H5v-1H3v-2H2V9H1V6h1V4h1V3h2z\"/>\n                        <path fill=\"#a34a62\" d=\"M8 4h1v3H8v2h1v3H8v-2H7V6h1zM4 5h2v1H5v2H3V7h1zm-1 5h3v2H5v-1H3zm9-5h1v2h1v1h-2V7h-2V6h2zm-2 5h3v1h-2v2h-1z\"/>\n                      </svg>"
    }
  },
  "contacts": {
    "website": "<svg class=\"contact-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"9\"/><path d=\"M3 12h18\"/></svg>",
    "github": "<svg class=\"contact-icon\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.334-5.466-5.932 0-1.31.468-2.382 1.236-3.222-.124-.303-.536-1.524.118-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404c1.02.005 2.045.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.912 1.235 3.222 0 4.61-2.805 5.628-5.478 5.922.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .32.216.694.825.576C20.565 22.092 24 17.592 24 12.297 24 5.67 18.627.297 12 .297Z\"/></svg>",
    "linkedin": "<svg class=\"contact-icon\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"5.5\" cy=\"5.5\" r=\"1.75\"/><path d=\"M4 9h3v11H4zm5 0h3v1.5c.6-1 1.8-1.8 3.3-1.8 3 0 4.7 1.8 4.7 5V20h-3v-6c0-1.6-.7-2.5-2-2.5-1.5 0-3 1-3 2.8V20H9z\"/></svg>",
    "youtube": "<svg class=\"contact-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"4\"/><path d=\"m10 9 5 3-5 3z\" fill=\"currentColor\" stroke=\"none\"/></svg>",
    "x": "<svg class=\"contact-icon\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M18.9 1.2h3.7l-8 9.1L24 22.8h-7.4l-5.8-7.5-6.6 7.5H.5l8.6-9.8L0 1.2h7.6l5.2 6.9zm-1.3 19.4h2L6.5 3.2H4.3z\"/></svg>",
    "instagram": "<svg class=\"contact-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.5\" cy=\"6.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></svg>",
    "facebook": "<svg class=\"contact-icon\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M14 22v-9h3l.5-3.5H14V7.2c0-1 .4-1.7 1.8-1.7H18V2.4A22 22 0 0 0 15.1 2C12.2 2 10 3.8 10 7v2.5H7V13h3v9z\"/></svg>"
  }
};
