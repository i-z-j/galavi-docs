[galavi](../globals.md) / TileSpec

# Interface: TileSpec

Defined in: [utils/tile.ts:215](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L215)

Layer-side declaration of "I am a tiled image; allocate a pool of this shape".
Layers return this from `getTileSpec()`; the view-side LayerRenderer creates a
`TilePool` (and the surrounding `TileManager`) from it. Strictly data-side —
layers themselves never touch the GPU.

## Properties

### tileSize

> **tileSize**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [utils/tile.ts:216](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L216)

***

### gridCells?

> `optional` **gridCells**: `9` \| `27`

Defined in: [utils/tile.ts:217](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L217)

***

### format?

> `optional` **format**: `GPUTextureFormat`

Defined in: [utils/tile.ts:218](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L218)

***

### bytesPerTexel?

> `optional` **bytesPerTexel**: `number`

Defined in: [utils/tile.ts:219](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L219)

***

### label?

> `optional` **label**: `string`

Defined in: [utils/tile.ts:220](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L220)

***

### maxPoolSize?

> `optional` **maxPoolSize**: `number`

Defined in: [utils/tile.ts:221](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L221)
