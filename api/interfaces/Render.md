[galavi](../globals.md) / Render

# Interface: Render

Defined in: [types.ts:185](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L185)

Render configuration

## Properties

### opacity?

> `optional` **opacity**: `number`

Defined in: [types.ts:187](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L187)

Opacity (0–1)

***

### blending?

> `optional` **blending**: `"translucent"` \| `"opaque"` \| `"additive"` \| `"minimum"`

Defined in: [types.ts:189](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L189)

Blending mode (default: 'translucent')

***

### colormap?

> `optional` **colormap**: `string`

Defined in: [types.ts:191](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L191)

Colormap name (e.g. 'gray', 'magma', 'viridis')

***

### color?

> `optional` **color**: `string`

Defined in: [types.ts:193](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L193)

Single-color ramp override (e.g. '#FF0000')

***

### contrastLimits?

> `optional` **contrastLimits**: \[`number`, `number`\]

Defined in: [types.ts:195](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L195)

Contrast limits [min, max] in normalized [0,1] range

***

### visible?

> `optional` **visible**: `boolean`

Defined in: [types.ts:197](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L197)

Whether this layer is visible

***

### wireframe?

> `optional` **wireframe**: `boolean`

Defined in: [types.ts:199](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L199)

Render geometry as wireframe (consumed by mesh-style layers).

***

### doubleSided?

> `optional` **doubleSided**: `boolean`

Defined in: [types.ts:201](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L201)

Disable back-face culling (consumed by mesh-style layers).

***

### shading?

> `optional` **shading**: `"surface"` \| `"flat"` \| `"wireframe"` \| `"xray"`

Defined in: [types.ts:203](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L203)

Shading model for surface-like layers.
