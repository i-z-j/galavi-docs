[galavi](../globals.md) / Galavi

# Class: Galavi

Defined in: [main.ts:56](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L56)

## Constructors

### new Galavi()

> **new Galavi**(`config`): [`Galavi`](Galavi.md)

Defined in: [main.ts:73](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L73)

#### Parameters

##### config

[`GalaviConfig`](../interfaces/GalaviConfig.md)

#### Returns

[`Galavi`](Galavi.md)

## Accessors

### camera

#### Get Signature

> **get** **camera**(): [`Camera`](../interfaces/Camera.md)

Defined in: [main.ts:180](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L180)

Current camera state (read-only by convention).

##### Returns

[`Camera`](../interfaces/Camera.md)

***

### target

#### Get Signature

> **get** **target**(): [`Vec3`](../type-aliases/Vec3.md)

Defined in: [main.ts:185](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L185)

Cloned copy of the current camera target position.

##### Returns

[`Vec3`](../type-aliases/Vec3.md)

***

### lod

#### Get Signature

> **get** **lod**(): [`Lod`](../interfaces/Lod.md)

Defined in: [main.ts:190](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L190)

Current LOD state (read-only by convention).

##### Returns

[`Lod`](../interfaces/Lod.md)

## Methods

### initGPU()

> **initGPU**(): `Promise`\<`void`\>

Defined in: [main.ts:90](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L90)

#### Returns

`Promise`\<`void`\>

***

### getState()

> **getState**(): [`State`](../interfaces/State.md)

Defined in: [main.ts:130](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L130)

Get the full state snapshot (mutable clone — safe for controls to mutate).

#### Returns

[`State`](../interfaces/State.md)

***

### setState()

> **setState**(`next`): `void`

Defined in: [main.ts:154](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L154)

Replace the full state. Normalizes, notifies subscribers, schedules render.

#### Parameters

##### next

[`State`](../interfaces/State.md)

#### Returns

`void`

***

### requestRender()

> **requestRender**(): `void`

Defined in: [main.ts:165](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L165)

Schedule a render of the current state without going through commit/notify.

Use for render-only triggers (e.g. tile uploads, animation ticks, async
geometry loads) where state did not logically change. Avoids the deep clone
+ subscriber fan-out of a full `setState(getState())` round trip.

#### Returns

`void`

***

### subscribe()

> **subscribe**(`callback`): () => `void`

Defined in: [main.ts:170](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L170)

Subscribe to state changes. Returns an unsubscribe function.

#### Parameters

##### callback

(`state`) => `void`

#### Returns

`Function`

##### Returns

`void`

***

### layer()

> **layer**(`id`): `undefined` \| `LayerAccessor`

Defined in: [main.ts:195](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L195)

Get a layer handle by ID, or undefined if not found.

#### Parameters

##### id

`string`

#### Returns

`undefined` \| `LayerAccessor`

***

### setTarget()

> **setTarget**(`target`): `void`

Defined in: [main.ts:254](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L254)

Set the camera target position (mode-aware: orbit recomputes position).

#### Parameters

##### target

[`Vec3`](../type-aliases/Vec3.md)

#### Returns

`void`

***

### setNavMode()

> **setNavMode**(`mode`): `void`

Defined in: [main.ts:267](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L267)

Switch navigation mode (orbit ↔ fly) with camera recomputation.

#### Parameters

##### mode

`"orbit"` | `"fly"`

#### Returns

`void`

***

### setLodMode()

> **setLodMode**(`mode`): `void`

Defined in: [main.ts:282](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L282)

Set LOD resolution mode.

#### Parameters

##### mode

`"auto"` | `"manual"`

#### Returns

`void`

***

### setLodLevel()

> **setLodLevel**(`level`): `void`

Defined in: [main.ts:290](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L290)

Set LOD resolution level (also switches to manual mode).

#### Parameters

##### level

`number`

#### Returns

`void`

***

### stepLod()

> **stepLod**(`delta`): `void`

Defined in: [main.ts:300](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L300)

Step LOD level by delta (also switches to manual mode).

#### Parameters

##### delta

`number`

#### Returns

`void`

***

### view()

> **view**(`viewId`): `ViewAccessor`

Defined in: [main.ts:339](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L339)

Get a view by ID.

#### Parameters

##### viewId

`string`

#### Returns

`ViewAccessor`

***

### getViewConfig()

> **getViewConfig**(`viewId`): `undefined` \| [`ViewConfig`](../interfaces/ViewConfig.md)

Defined in: [main.ts:357](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L357)

#### Parameters

##### viewId

`string`

#### Returns

`undefined` \| [`ViewConfig`](../interfaces/ViewConfig.md)

***

### setActiveView()

> **setActiveView**(`viewId`): `void`

Defined in: [main.ts:361](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L361)

#### Parameters

##### viewId

`string`

#### Returns

`void`

***

### getActiveView()

> **getActiveView**(): `undefined` \| `string`

Defined in: [main.ts:379](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L379)

#### Returns

`undefined` \| `string`

***

### mount()

> **mount**(`viewId`, `canvas`): `Promise`\<`void`\>

Defined in: [main.ts:383](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L383)

#### Parameters

##### viewId

`string`

##### canvas

`HTMLCanvasElement`

#### Returns

`Promise`\<`void`\>

***

### mountAll()

> **mountAll**(`canvases`): `Promise`\<`void`\>

Defined in: [main.ts:392](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L392)

#### Parameters

##### canvases

`Record`\<`string`, `HTMLCanvasElement`\>

#### Returns

`Promise`\<`void`\>

***

### unmount()

> **unmount**(`viewId`): `void`

Defined in: [main.ts:402](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L402)

#### Parameters

##### viewId

`string`

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [main.ts:412](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/main.ts#L412)

#### Returns

`void`
