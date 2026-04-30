[galavi](../globals.md) / TileFramePlan

# Interface: TileFramePlan\<T\>

Defined in: [utils/tile.ts:228](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L228)

One frame's tile request from a layer. Returned by `BaseLayer.planTiles()`.
Renderer interprets this against its `TileManager` to manage residency.

## Type Parameters

• **T** *extends* [`TilePlacement`](TilePlacement.md) = [`TilePlacement`](TilePlacement.md)

## Properties

### plan

> **plan**: [`TilePlan`](TilePlan.md)\<`T`\>

Defined in: [utils/tile.ts:229](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L229)

***

### loader

> **loader**: [`TileLoader`](TileLoader.md)\<`T`\>

Defined in: [utils/tile.ts:230](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L230)

***

### inBounds()?

> `optional` **inBounds**: (`tile`) => `boolean`

Defined in: [utils/tile.ts:231](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L231)

#### Parameters

##### tile

`T`

#### Returns

`boolean`
