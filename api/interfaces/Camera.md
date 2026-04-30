[galavi](../globals.md) / Camera

# Interface: Camera

Defined in: [types.ts:211](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L211)

Camera — position and orientation in physical space

## Properties

### navMode

> **navMode**: `"orbit"` \| `"fly"`

Defined in: [types.ts:213](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L213)

Navigation mode

***

### projMode

> **projMode**: `"perspective"` \| `"orthographic"`

Defined in: [types.ts:215](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L215)

Projection mode

***

### position

> **position**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [types.ts:217](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L217)

Camera position spatial coordinates

***

### target

> **target**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [types.ts:219](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L219)

Focal point spatial coordinates

***

### up?

> `optional` **up**: [`Vec3`](../type-aliases/Vec3.md)

Defined in: [types.ts:221](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L221)

Up direction vector, default [0,1,0]
