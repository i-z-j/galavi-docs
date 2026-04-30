[galavi](../globals.md) / TileSource

# Interface: TileSource

Defined in: [utils/tile.ts:20](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L20)

Tile source — describes a tiled dataset for the tile pool / loader

## Properties

### size

> **size**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [utils/tile.ts:21](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L21)

***

### tileSize

> **tileSize**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [utils/tile.ts:22](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L22)

***

### levelRange

> **levelRange**: \[`number`, `number`\]

Defined in: [utils/tile.ts:23](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L23)

## Methods

### fetchTile()

> **fetchTile**(`coord`): `Promise`\<`ArrayBuffer`\>

Defined in: [utils/tile.ts:24](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L24)

#### Parameters

##### coord

[`TileCoord`](TileCoord.md)

#### Returns

`Promise`\<`ArrayBuffer`\>
