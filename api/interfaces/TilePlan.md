[galavi](../globals.md) / TilePlan

# Interface: TilePlan\<T\>

Defined in: [utils/tile.ts:556](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L556)

## Type Parameters

• **T** *extends* [`TilePlacement`](TilePlacement.md)

## Properties

### viewportOrigin

> **viewportOrigin**: `number`[]

Defined in: [utils/tile.ts:558](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L558)

Viewport origin in normalized data-space (length = gridDim).

***

### viewportSize

> **viewportSize**: `number`[]

Defined in: [utils/tile.ts:560](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L560)

Viewport size in normalized data-space (length = gridDim).

***

### bucket

> **bucket**: `number`[]

Defined in: [utils/tile.ts:562](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L562)

Center bucket coords (length = gridDim).

***

### tileNormSize

> **tileNormSize**: `number`[]

Defined in: [utils/tile.ts:564](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L564)

Per-axis tile size in normalized [0,1] (length = gridDim).

***

### tiles

> **tiles**: `T`[]

Defined in: [utils/tile.ts:566](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L566)

Generated tile descriptors. Length = 3 ** gridDim.

***

### gridDim

> **gridDim**: `2` \| `3`

Defined in: [utils/tile.ts:568](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L568)

Dimensionality of the planar grid: 2 (3×3) or 3 (3×3×3).
