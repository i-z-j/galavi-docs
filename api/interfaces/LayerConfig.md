[galavi](../globals.md) / LayerConfig

# Interface: LayerConfig

Defined in: [types.ts:93](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L93)

Layer config — defines a data layer

## Properties

### id

> **id**: `string`

Defined in: [types.ts:95](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L95)

Layer ID

***

### type

> **type**: `string`

Defined in: [types.ts:97](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L97)

Layer type

***

### data?

> `optional` **data**: [`Data`](Data.md)

Defined in: [types.ts:99](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L99)

Data configuration

***

### render?

> `optional` **render**: [`Render`](Render.md)

Defined in: [types.ts:101](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L101)

Render configuration

***

### options?

> `optional` **options**: `Record`\<`string`, `unknown`\>

Defined in: [types.ts:103](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L103)

Type-specific options (includes selection: { c?, ... })
