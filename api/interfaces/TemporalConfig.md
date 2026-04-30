[galavi](../globals.md) / TemporalConfig

# Interface: TemporalConfig

Defined in: [types.ts:137](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L137)

Temporal configuration — maps frame indices to physical time

## Properties

### frameCount

> **frameCount**: `number`

Defined in: [types.ts:139](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L139)

Total number of timepoints

***

### frameInterval

> **frameInterval**: `number`

Defined in: [types.ts:141](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L141)

Physical time per frame in `unit`

***

### startTime?

> `optional` **startTime**: `number`

Defined in: [types.ts:143](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L143)

Time offset of frame 0 (default 0)

***

### unit?

> `optional` **unit**: `"second"` \| `"millisecond"`

Defined in: [types.ts:145](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/types.ts#L145)

Time unit (default 'second')
