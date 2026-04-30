[galavi](../globals.md) / GalaviConfig

# Interface: GalaviConfig

Defined in: [types.ts:25](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L25)

Galavi configuration — everything needed to create a Galavi instance.

Combines state (the WHAT) and view configurations (the HOW).
`await createGalavi(config)` inits GPU, mounts views, returns ready instance.

## Properties

### state

> **state**: [`State`](State.md)

Defined in: [types.ts:27](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L27)

State — physical space, layers, exploration

***

### views

> **views**: `Record`\<`string`, [`ViewConfig`](ViewConfig.md)\>

Defined in: [types.ts:29](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L29)

View configurations keyed by view name
