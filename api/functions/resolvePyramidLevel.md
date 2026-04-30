[galavi](../globals.md) / resolvePyramidLevel

# Function: resolvePyramidLevel()

> **resolvePyramidLevel**(`effectiveScale`, `levelRange`, `opts`): `number`

Defined in: [utils/tile.ts:116](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L116)

Resolve a pyramid level given mode + auto/manual hints. In manual mode,
clamps `resolutionLevel` (or `fallbackLevel`) to range. In auto mode,
delegates to `pickPyramidLevel`.

## Parameters

### effectiveScale

`number`

### levelRange

readonly \[`number`, `number`\]

### opts

#### resolutionMode

`"auto"` \| `"manual"`

#### resolutionLevel

`number`

#### levelScales

readonly [`Vec3`](../type-aliases/Vec3.md)[]

#### fallbackLevel

`number`

## Returns

`number`
