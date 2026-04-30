[galavi](../globals.md) / aabbFromPositions

# Function: aabbFromPositions()

> **aabbFromPositions**(`positions`, `stride`): `object`

Defined in: [utils/geometry.ts:14](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/geometry.ts#L14)

Compute axis-aligned bounding box from a packed positions buffer.
Stride defaults to 3 (xyz). Empty input returns the unit cube.

## Parameters

### positions

`Float32Array`

### stride

`number` = `3`

## Returns

`object`

### min

> **min**: \[`number`, `number`, `number`\]

### max

> **max**: \[`number`, `number`, `number`\]
