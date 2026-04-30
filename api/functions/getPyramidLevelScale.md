[galavi](../globals.md) / getPyramidLevelScale

# Function: getPyramidLevelScale()

> **getPyramidLevelScale**(`level`, `levelScales`?): [`Vec3`](../type-aliases/Vec3.md)

Defined in: [utils/tile.ts:68](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L68)

Per-level voxel scale relative to level 0 (e.g. [2, 2, 2] at level 1).
Defaults to a uniform power-of-two pyramid when `levelScales` is absent.

## Parameters

### level

`number`

### levelScales?

readonly [`Vec3`](../type-aliases/Vec3.md)[]

## Returns

[`Vec3`](../type-aliases/Vec3.md)
