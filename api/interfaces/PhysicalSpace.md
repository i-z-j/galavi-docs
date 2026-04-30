[galavi](../globals.md) / PhysicalSpace

# Interface: PhysicalSpace

Defined in: [types.ts:81](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L81)

PhysicalSpace — physical coordinate system and dataset metadata.

All layers target the same physical space.

## Properties

### spatial

> **spatial**: [`SpatialConfig`](SpatialConfig.md)

Defined in: [types.ts:83](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L83)

Spatial configuration — maps voxel space to physical coordinates

***

### temporal?

> `optional` **temporal**: [`TemporalConfig`](TemporalConfig.md)

Defined in: [types.ts:85](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L85)

Temporal configuration for time-series data

***

### channels?

> `optional` **channels**: [`ChannelConfig`](ChannelConfig.md)

Defined in: [types.ts:87](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L87)

Channel configuration — authoritative channel definitions
