[galavi](../globals.md) / pickPyramidLevel

# Function: pickPyramidLevel()

> **pickPyramidLevel**(`effectiveScale`, `levelRange`, `levelScales`?): `number`

Defined in: [utils/tile.ts:91](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L91)

Choose the coarsest pyramid level whose sampling density still satisfies
`effectiveScale`. With no `levelScales`, behaves as a uniform power-of-two
pyramid: `levelRange[1] - floor(log2(effectiveScale))`.

## Parameters

### effectiveScale

`number`

### levelRange

readonly \[`number`, `number`\]

### levelScales?

readonly [`Vec3`](../type-aliases/Vec3.md)[]

## Returns

`number`
