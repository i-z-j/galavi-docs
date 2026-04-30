[galavi](../globals.md) / EMPTY\_VERTEX\_BUFFER

# Variable: EMPTY\_VERTEX\_BUFFER

> `const` **EMPTY\_VERTEX\_BUFFER**: `Float32Array`\<`ArrayBuffer`\>

Defined in: [utils/geometry.ts:8](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/geometry.ts#L8)

Empty placeholder vertex buffer for instanced layers whose actual vertex
data comes from a storage buffer or shader-side const array. WebGPU still
requires a non-empty bound vertex buffer; this 6-float stub is large enough
for any topology used in the codebase (line-list × 1 instance up to
triangle-list × 1 instance).
