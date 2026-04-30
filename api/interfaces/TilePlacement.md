[galavi](../globals.md) / TilePlacement

# Interface: TilePlacement

Defined in: [utils/tile.ts:549](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L549)

A tile placed at a planner grid cell. Carries the load `id`, its grid
index, voxel-space position, and pyramid level. Concrete layers may
extend `T` with extra fields they need at fetch time.

## Properties

### id

> **id**: `string`

Defined in: [utils/tile.ts:550](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L550)

***

### gridIdx

> **gridIdx**: `number`

Defined in: [utils/tile.ts:551](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L551)

***

### voxelPos

> **voxelPos**: `number`[]

Defined in: [utils/tile.ts:552](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L552)

***

### level

> **level**: `number`

Defined in: [utils/tile.ts:553](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L553)
