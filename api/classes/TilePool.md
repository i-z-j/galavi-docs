[galavi](../globals.md) / TilePool

# Class: TilePool

Defined in: [utils/tile.ts:303](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L303)

Unified 3D tile pool. Manages a pre-allocated 3D texture where each
"slot" holds one tile. 2D tiles use depth=1 (same code path).

Region per slot: start/scale/bias/tex_offset/tex_scale (20 floats = 80 bytes).

## Constructors

### new TilePool()

> **new TilePool**(`config`): [`TilePool`](TilePool.md)

Defined in: [utils/tile.ts:323](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L323)

#### Parameters

##### config

[`TilePoolConfig`](../interfaces/TilePoolConfig.md)

#### Returns

[`TilePool`](TilePool.md)

## Properties

### texture

> `readonly` **texture**: `GPUTexture`

Defined in: [utils/tile.ts:304](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L304)

***

### indexBuffer

> `readonly` **indexBuffer**: `GPUBuffer`

Defined in: [utils/tile.ts:305](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L305)

***

### readyBuffer

> `readonly` **readyBuffer**: `GPUBuffer`

Defined in: [utils/tile.ts:306](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L306)

***

### regionBuffer

> `readonly` **regionBuffer**: `GPUBuffer`

Defined in: [utils/tile.ts:307](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L307)

***

### grid

> `readonly` **grid**: `number`

Defined in: [utils/tile.ts:314](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L314)

Grid cells: 9 (3×3×1) for 2D tiles, 27 (3×3×3) for 3D tiles

***

### poolSize

> `readonly` **poolSize**: `number`

Defined in: [utils/tile.ts:315](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L315)

***

### invPoolSize

> `readonly` **invPoolSize**: `number`

Defined in: [utils/tile.ts:316](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L316)

***

### device

> `readonly` **device**: `GPUDevice`

Defined in: [utils/tile.ts:317](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L317)

***

### tileSize

> `readonly` **tileSize**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [utils/tile.ts:320](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L320)

## Accessors

### gridSize

#### Get Signature

> **get** **gridSize**(): `number`

Defined in: [utils/tile.ts:417](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L417)

##### Returns

`number`

***

### capacity

#### Get Signature

> **get** **capacity**(): `number`

Defined in: [utils/tile.ts:418](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L418)

##### Returns

`number`

## Methods

### getSlot()

> **getSlot**(`tileId`): `undefined` \| `number`

Defined in: [utils/tile.ts:420](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L420)

#### Parameters

##### tileId

`string`

#### Returns

`undefined` \| `number`

***

### reset()

> **reset**(): `void`

Defined in: [utils/tile.ts:424](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L424)

#### Returns

`void`

***

### allocateSlot()

> **allocateSlot**(`tileId`): `number`

Defined in: [utils/tile.ts:432](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L432)

#### Parameters

##### tileId

`string`

#### Returns

`number`

***

### uploadTile()

> **uploadTile**(`slot`, `data`, `region`): `void`

Defined in: [utils/tile.ts:449](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L449)

#### Parameters

##### slot

`number`

##### data

`ArrayBuffer`

##### region

###### start

`number`[]

###### scale

`number`[]

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [utils/tile.ts:516](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L516)

#### Returns

`void`
