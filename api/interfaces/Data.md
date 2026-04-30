[galavi](../globals.md) / Data

# Interface: Data

Defined in: [types.ts:161](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L161)

Data configuration

## Properties

### url?

> `optional` **url**: `string`

Defined in: [types.ts:163](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L163)

Source URL or path

***

### urlTemplate?

> `optional` **urlTemplate**: `string`

Defined in: [types.ts:173](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L173)

URL template for tile/surface fetching.

Placeholders: {url}, {level}, {x}, {y}, {z}.
Selection-dimension placeholders from `options.selection`
(e.g. {c} for channel).

#### Example

```ts
"{url}:img3d:{level}:{c}:{z},{y},{x}"
```

***

### fetch()?

> `optional` **fetch**: (`options`?) => `Promise`\<`ArrayBuffer`\>

Defined in: [types.ts:175](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L175)

Custom fetch function (overrides urlTemplate)

#### Parameters

##### options?

###### level

`number`

###### position

`number`[]

###### selection

`Record`\<`string`, `number`\>

#### Returns

`Promise`\<`ArrayBuffer`\>

***

### transform?

> `optional` **transform**: `number`[]

Defined in: [types.ts:181](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L181)
