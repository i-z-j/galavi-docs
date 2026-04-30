[galavi](../globals.md) / TileManager

# Class: TileManager\<T\>

Defined in: [utils/tile.ts:650](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L650)

`TileManager<T>` — composition helper held by tileable layers.

Owns a `TilePool` + `TileLoadQueue` + `loadedTiles` eviction set, the per-grid
`prevIndices` mapping, and a shared `pump`/`loadOne` runner. Concrete layers
compute the per-frame `TilePlan` (level, resSize, makeTile) and call
`commit(plan, loader, opts?)` to push the plan onto the GPU + load queue.

## Type Parameters

• **T** *extends* [`TilePlacement`](../interfaces/TilePlacement.md)

## Constructors

### new TileManager()

> **new TileManager**\<`T`\>(`maxConcurrent`): [`TileManager`](TileManager.md)\<`T`\>

Defined in: [utils/tile.ts:658](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L658)

#### Parameters

##### maxConcurrent

`number` = `4`

#### Returns

[`TileManager`](TileManager.md)\<`T`\>

## Properties

### pool?

> `optional` **pool**: [`TilePool`](TilePool.md)

Defined in: [utils/tile.ts:651](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L651)

***

### queue

> `readonly` **queue**: [`TileLoadQueue`](TileLoadQueue.md)\<`T`\>

Defined in: [utils/tile.ts:652](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L652)

***

### loadedTiles

> `readonly` **loadedTiles**: `Set`\<`string`\>

Defined in: [utils/tile.ts:653](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L653)

## Methods

### init()

> **init**(`config`): `void`

Defined in: [utils/tile.ts:663](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L663)

Synchronous pool construction. Idempotent.

#### Parameters

##### config

[`TilePoolConfig`](../interfaces/TilePoolConfig.md)

#### Returns

`void`

***

### setLoader()

> **setLoader**(`loader`): `void`

Defined in: [utils/tile.ts:668](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L668)

#### Parameters

##### loader

[`TileLoader`](../interfaces/TileLoader.md)\<`T`\>

#### Returns

`void`

***

### setOnUpdate()

> **setOnUpdate**(`cb`?): `void`

Defined in: [utils/tile.ts:672](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L672)

#### Parameters

##### cb?

() => `void`

#### Returns

`void`

***

### invalidatePrev()

> **invalidatePrev**(): `void`

Defined in: [utils/tile.ts:677](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L677)

Forget the previous-frame slot mapping (e.g. on level / source change).

#### Returns

`void`

***

### commit()

> **commit**(`plan`, `loader`, `opts`?): `void`

Defined in: [utils/tile.ts:692](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L692)

Push a `planTiles` result onto the GPU + load queue:
  1. Write index buffer (current + prev slot per grid cell).
  2. Filter tiles needing a fetch (in-bounds, no slot, not loading).
  3. Sort by Manhattan distance from grid center.
  4. Bind per-frame loader, set the desired set, pump the queue.

Layers must call `setOnUpdate`/`setLoader` once at construction; `commit`
accepts a fresh `loader` per call because the closures usually capture
source / selection / sliceIndex that change between frames.

#### Parameters

##### plan

[`TilePlan`](../interfaces/TilePlan.md)\<`T`\>

##### loader

[`TileLoader`](../interfaces/TileLoader.md)\<`T`\>

##### opts?

###### inBounds

(`tile`) => `boolean`

#### Returns

`void`

***

### pump()

> **pump**(): `void`

Defined in: [utils/tile.ts:730](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L730)

Schedule any pending tile loads up to the queue's concurrency limit.

#### Returns

`void`

***

### reset()

> **reset**(): `void`

Defined in: [utils/tile.ts:768](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L768)

Drop all in-flight loads, the cache, the prev-slot map, and the pool.

#### Returns

`void`
