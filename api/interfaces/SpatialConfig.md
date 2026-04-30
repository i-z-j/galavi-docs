[galavi](../globals.md) / SpatialConfig

# Interface: SpatialConfig

Defined in: [types.ts:123](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L123)

Spatial configuration — maps voxel space to physical coordinates

## Properties

### size

> **size**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [types.ts:125](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L125)

Physical bounding box extent [x,y,z] (default [1,1,1], a.k.a [0,1]³ space)

***

### unit?

> `optional` **unit**: [`PhysicalUnit`](../type-aliases/PhysicalUnit.md) \| `string` & `object`

Defined in: [types.ts:127](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L127)

Physical unit (default 'µm')

***

### spacing?

> `optional` **spacing**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [types.ts:129](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L129)

Voxel size [x,y,z] in physical units (for LOD, scalebar)

***

### origin?

> `optional` **origin**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [types.ts:131](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L131)

Physical coordinate of voxel [0,0,0] (default [0,0,0])

***

### transform?

> `optional` **transform**: `number`[]

Defined in: [types.ts:133](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L133)

Optional global 4×4 affine matrix, column-major (rotation/shear from OME coordTransform)
