[galavi](../globals.md) / resolveDataUrl

# Function: resolveDataUrl()

> **resolveDataUrl**(`source`, `vars`?): `string`

Defined in: [utils/tile.ts:148](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/tile.ts#L148)

Resolve a `Data` source to a concrete URL.

If `urlTemplate` is set, substitutes `{url}` plus every key in `vars`
(with values stringified). Otherwise falls back to `url`. Throws when
neither is defined. The single substitution path used by tile fetchers,
surface loaders, and shape loaders.

## Parameters

### source

`Pick`\<[`Data`](../interfaces/Data.md), `"url"` \| `"urlTemplate"`\>

### vars?

`Record`\<`string`, `undefined` \| `string` \| `number`\>

## Returns

`string`
