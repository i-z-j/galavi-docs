[galavi](../globals.md) / normalizeWheel

# Function: normalizeWheel()

> **normalizeWheel**(`event`): `number`

Defined in: [utils/input.ts:28](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/input.ts#L28)

Normalize a WheelEvent into device-agnostic scroll "notches".

One notch ≈ one discrete mouse wheel click ≈ one trackpad scroll gesture step.
Result magnitude is typically in [0.1, 3.0] per event.

Handles:
- deltaMode (pixel / line / page)
- macOS trackpad continuous scrolling (many small pixel deltas)
- Windows/Linux discrete wheel (large 120px jumps)
- High-DPI pixel scaling

## Parameters

### event

`WheelEvent`

## Returns

`number`
