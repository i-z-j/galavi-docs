[galavi](../globals.md) / TileLoader

# Interface: TileLoader\<T\>

Defined in: [utils/tile.ts:535](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L535)

Per-tile fetch + region strategy used by `TileManager.loadOne`.
Layers (Volume, Slice) supply this to express how a tile resolves into
bytes and a viewport-region descriptor for `TilePool.uploadTile`.

## Type Parameters

• **T** *extends* `object`

## Methods

### fetch()

> **fetch**(`req`): `Promise`\<`ArrayBuffer`\>

Defined in: [utils/tile.ts:536](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L536)

#### Parameters

##### req

`T`

#### Returns

`Promise`\<`ArrayBuffer`\>

***

### region()

> **region**(`req`): `object`

Defined in: [utils/tile.ts:537](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L537)

#### Parameters

##### req

`T`

#### Returns

`object`

##### start

> **start**: `number`[]

##### scale

> **scale**: `number`[]
