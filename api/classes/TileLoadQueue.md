[galavi](../globals.md) / TileLoadQueue

# Class: TileLoadQueue\<T\>

Defined in: [utils/tile.ts:235](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L235)

## Type Parameters

• **T** *extends* `object`

## Constructors

### new TileLoadQueue()

> **new TileLoadQueue**\<`T`\>(`maxConcurrentLoads`): [`TileLoadQueue`](TileLoadQueue.md)\<`T`\>

Defined in: [utils/tile.ts:242](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L242)

#### Parameters

##### maxConcurrentLoads

`number` = `4`

#### Returns

[`TileLoadQueue`](TileLoadQueue.md)\<`T`\>

## Accessors

### currentGeneration

#### Get Signature

> **get** **currentGeneration**(): `number`

Defined in: [utils/tile.ts:244](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L244)

##### Returns

`number`

## Methods

### isLoading()

> **isLoading**(`id`): `boolean`

Defined in: [utils/tile.ts:248](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L248)

#### Parameters

##### id

`string`

#### Returns

`boolean`

***

### shouldAccept()

> **shouldAccept**(`id`, `generation`): `boolean`

Defined in: [utils/tile.ts:252](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L252)

#### Parameters

##### id

`string`

##### generation

`number`

#### Returns

`boolean`

***

### setDesired()

> **setDesired**(`desiredIds`, `pendingTiles`): `void`

Defined in: [utils/tile.ts:256](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L256)

#### Parameters

##### desiredIds

`Iterable`\<`string`\>

##### pendingTiles

`T`[]

#### Returns

`void`

***

### reset()

> **reset**(): `void`

Defined in: [utils/tile.ts:261](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L261)

#### Returns

`void`

***

### finish()

> **finish**(`id`): `void`

Defined in: [utils/tile.ts:268](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L268)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### pump()

> **pump**(`canStart`, `startLoad`): `void`

Defined in: [utils/tile.ts:273](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L273)

#### Parameters

##### canStart

(`tile`) => `boolean`

##### startLoad

(`tile`, `generation`) => `void`

#### Returns

`void`
