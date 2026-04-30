---
layout: home

hero:
  name    : "Galavi"
  text    : "WebGPU visualization for scientific data"
  tagline : "One state model. A few pluggable building blocks. 3D-native."
  image:
    src : /hero.webp
    alt : Galavi
  actions:
    - theme : brand
      text  : Get Started
      link  : /guide/getting-started
    - theme : alt
      text  : Design Philosophy
      link  : /guide/design
    - theme : alt
      text  : View on GitHub
      link  : https://github.com/i-z-j/galavi

features:
  - icon  : ⚡
    title : WebGPU-native
    details: Modern GPU pipeline wrapped behind a declarative config. No bind-group plumbing in your application code.
  - icon  : 🧩
    title : Pluggable building blocks
    details: Layers, controls, overlays, and views — all extensible through the same registry API used by the built-ins.
  - icon  : 🧠
    title : Serializable shared state
    details: One state object describes the whole scene. Save it, restore it, share it across views or peers.
  - icon  : 🗺️
    title : 3D-native
    details: Volume, surface, slice, and navigator views share one camera. 2D projections derive from 3D, not the other way around.
  - icon  : 🧱
    title : Tile-based at scale
    details: Built-in chunked-pyramid contract for OME-Zarr and similar large datasets, with shared planning across volume and slice views.
  - icon  : 🪶
    title : No framework lock-in
    details: Pure TypeScript. Mount into Vue, React, or vanilla. Persistent objects are plain types.
---
