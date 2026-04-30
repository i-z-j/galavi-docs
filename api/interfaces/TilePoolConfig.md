[galavi](../globals.md) / TilePoolConfig

# Interface: TilePoolConfig

Defined in: [utils/tile.ts:193](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L193)

## Properties

### device

> **device**: `GPUDevice`

Defined in: [utils/tile.ts:194](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L194)

***

### tileSize

> **tileSize**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [utils/tile.ts:196](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L196)

Tile dimensions in texels: [width, height, depth]. Use depth=1 for 2D tiles.

***

### gridCells?

> `optional` **gridCells**: `9` \| `27`

Defined in: [utils/tile.ts:198](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L198)

Optional explicit grid cell count. Defaults to 9 for 2D tiles and 27 for 3D tiles.

***

### format?

> `optional` **format**: `GPUTextureFormat`

Defined in: [utils/tile.ts:200](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L200)

Texture format (default: "r16float")

***

### bytesPerTexel?

> `optional` **bytesPerTexel**: `number`

Defined in: [utils/tile.ts:202](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L202)

Bytes per texel for the format (default: 2 for r16float)

***

### label?

> `optional` **label**: `string`

Defined in: [utils/tile.ts:204](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L204)

Optional label prefix for GPU resources

***

### maxPoolSize?

> `optional` **maxPoolSize**: `number`

Defined in: [utils/tile.ts:206](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L206)

Maximum pool size cap (default: computed from GPU limits)
