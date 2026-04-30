[galavi](../globals.md) / normalizeDrag

# Function: normalizeDrag()

> **normalizeDrag**(`rawDx`, `rawDy`, `canvasWidth`, `canvasHeight`): `object`

Defined in: [utils/input.ts:64](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/input.ts#L64)

Normalize a pointer drag delta from raw pixels to viewport-fraction units.

Returns { dx, dy } where 1.0 = full canvas dimension.
Accounts for devicePixelRatio so behavior is consistent across HiDPI screens.

## Parameters

### rawDx

`number`

### rawDy

`number`

### canvasWidth

`number`

### canvasHeight

`number`

## Returns

`object`

### dx

> **dx**: `number`

### dy

> **dy**: `number`
