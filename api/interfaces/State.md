[galavi](../globals.md) / State

# Interface: State

Defined in: [types.ts:42](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L42)

State — the global sharable state.

Three tiers by update frequency:
- physical: physical coordinate system, set once, rarely changes (optional)
- layers: data layer configurations, moderate updates
- exploration: navigation and interaction state, frequent updates

This is what gets serialized and restored.

## Properties

### physical?

> `optional` **physical**: [`PhysicalSpace`](PhysicalSpace.md)

Defined in: [types.ts:44](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L44)

Physical coordinate system (optional — defaults to normalized [0,1]³ µm space)

***

### layers

> **layers**: [`LayerConfig`](LayerConfig.md)[]

Defined in: [types.ts:46](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L46)

Ordered layer list (first = bottom, last = top)

***

### exploration

> **exploration**: [`Exploration`](Exploration.md)

Defined in: [types.ts:48](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L48)

Navigation and interaction state
