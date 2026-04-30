[galavi](../globals.md) / BaseView

# Class: `abstract` BaseView

Defined in: [view/base.ts:86](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L86)

## Constructors

### new BaseView()

> **new BaseView**(`id`): [`BaseView`](BaseView.md)

Defined in: [view/base.ts:115](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L115)

#### Parameters

##### id

`string`

#### Returns

[`BaseView`](BaseView.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [view/base.ts:87](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L87)

***

### viewType

> `readonly` **viewType**: `string`

Defined in: [view/base.ts:88](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L88)

***

### canvas

> **canvas**: `HTMLCanvasElement`

Defined in: [view/base.ts:90](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L90)

***

### device

> `protected` **device**: `GPUDevice`

Defined in: [view/base.ts:91](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L91)

***

### context

> `protected` **context**: `GPUCanvasContext`

Defined in: [view/base.ts:92](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L92)

***

### galavi?

> `protected` `optional` **galavi**: [`Galavi`](Galavi.md)

Defined in: [view/base.ts:94](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L94)

***

### layerEntries

> `protected` **layerEntries**: [`BaseLayer`](BaseLayer.md)[] = `[]`

Defined in: [view/base.ts:95](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L95)

***

### overlays

> `protected` **overlays**: [`BaseOverlay`](BaseOverlay.md)[] = `[]`

Defined in: [view/base.ts:96](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L96)

***

### isActive

> **isActive**: `boolean` = `false`

Defined in: [view/base.ts:106](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L106)

Whether this view is currently active (managed by Explorer)

## Accessors

### hasEventsEnabled

#### Get Signature

> **get** **hasEventsEnabled**(): `boolean`

Defined in: [view/base.ts:701](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L701)

##### Returns

`boolean`

***

### gpuDevice

#### Get Signature

> **get** **gpuDevice**(): `GPUDevice`

Defined in: [view/base.ts:746](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L746)

##### Returns

`GPUDevice`

***

### gpuContext

#### Get Signature

> **get** **gpuContext**(): `GPUCanvasContext`

Defined in: [view/base.ts:749](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L749)

##### Returns

`GPUCanvasContext`

***

### canvasElement

#### Get Signature

> **get** **canvasElement**(): `HTMLCanvasElement`

Defined in: [view/base.ts:752](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L752)

##### Returns

`HTMLCanvasElement`

## Methods

### initGPUResources()

> `abstract` `protected` **initGPUResources**(): `Promise`\<`void`\>

Defined in: [view/base.ts:132](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L132)

Override to create device-scoped GPU resources (pipelines, buffers, bind
groups, samplers). Called at most once per view instance, before the first
`mount()` returns.

Format-bound resources (render pipelines targeting the swap-chain format)
may be created here, but subclasses MUST also handle
[onCanvasFormatChanged](BaseView.md#oncanvasformatchanged) to invalidate them when the preferred
canvas format changes between mounts (e.g. swapping to an HDR display).

#### Returns

`Promise`\<`void`\>

***

### onCanvasFormatChanged()

> `protected` **onCanvasFormatChanged**(): `void`

Defined in: [view/base.ts:139](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L139)

Hook called by `mount()` when re-mounting on a different canvas whose
preferred format differs from the previously-bound canvas. Default no-op;
override to invalidate format-bound render pipelines (e.g. by calling
`pipeline.markDirty()` on any owned `ImagePipeline`).

#### Returns

`void`

***

### onDestroy()

> `protected` **onDestroy**(): `void`

Defined in: [view/base.ts:140](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L140)

#### Returns

`void`

***

### renderFrame()

> `abstract` `protected` **renderFrame**(`state`): `void`

Defined in: [view/base.ts:146](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L146)

Override to render all layer entries.
Called on each state change.

#### Parameters

##### state

[`State`](../interfaces/State.md)

#### Returns

`void`

***

### render()

> **render**(`state`): `void`

Defined in: [view/base.ts:147](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L147)

#### Parameters

##### state

[`State`](../interfaces/State.md)

#### Returns

`void`

***

### setDevice()

> **setDevice**(`device`): `void`

Defined in: [view/base.ts:174](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L174)

#### Parameters

##### device

`GPUDevice`

#### Returns

`void`

***

### mount()

> **mount**(`canvas`): `Promise`\<`void`\>

Defined in: [view/base.ts:185](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L185)

#### Parameters

##### canvas

`HTMLCanvasElement`

#### Returns

`Promise`\<`void`\>

***

### unmount()

> **unmount**(): `void`

Defined in: [view/base.ts:238](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L238)

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [view/base.ts:251](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L251)

#### Returns

`void`

***

### onLayersChanged()

> `abstract` `protected` **onLayersChanged**(): `void`

Defined in: [view/base.ts:284](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L284)

Override to rebuild pipelines when layers change.

#### Returns

`void`

***

### addLayer()

> **addLayer**(`layer`): `void`

Defined in: [view/base.ts:286](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L286)

#### Parameters

##### layer

[`BaseLayer`](BaseLayer.md)

#### Returns

`void`

***

### removeLayer()

> **removeLayer**(`layer`): `void`

Defined in: [view/base.ts:294](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L294)

#### Parameters

##### layer

[`BaseLayer`](BaseLayer.md)

#### Returns

`void`

***

### setLayers()

> **setLayers**(`entries`): `void`

Defined in: [view/base.ts:303](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L303)

#### Parameters

##### entries

[`BaseLayer`](BaseLayer.md)[]

#### Returns

`void`

***

### getLayers()

> **getLayers**(): readonly [`BaseLayer`](BaseLayer.md)[]

Defined in: [view/base.ts:314](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L314)

#### Returns

readonly [`BaseLayer`](BaseLayer.md)[]

***

### addOverlay()

> **addOverlay**(`overlay`): `void`

Defined in: [view/base.ts:320](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L320)

#### Parameters

##### overlay

[`BaseOverlay`](BaseOverlay.md)

#### Returns

`void`

***

### removeOverlay()

> **removeOverlay**(`overlay`): `void`

Defined in: [view/base.ts:326](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L326)

#### Parameters

##### overlay

[`BaseOverlay`](BaseOverlay.md)

#### Returns

`void`

***

### setOverlays()

> **setOverlays**(`list`): `void`

Defined in: [view/base.ts:334](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L334)

#### Parameters

##### list

[`BaseOverlay`](BaseOverlay.md)[]

#### Returns

`void`

***

### getOverlays()

> **getOverlays**(): readonly [`BaseOverlay`](BaseOverlay.md)[]

Defined in: [view/base.ts:344](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L344)

#### Returns

readonly [`BaseOverlay`](BaseOverlay.md)[]

***

### setControls()

> **setControls**(`controls`): `void`

Defined in: [view/base.ts:351](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L351)

Set the view's local control chain.

#### Parameters

##### controls

[`BaseControl`](BaseControl.md)[]

#### Returns

`void`

***

### getControls()

> **getControls**(): readonly [`BaseControl`](BaseControl.md)[]

Defined in: [view/base.ts:356](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L356)

Get the view's local controls.

#### Returns

readonly [`BaseControl`](BaseControl.md)[]

***

### getSceneBounds()

> `protected` **getSceneBounds**(): `object`

Defined in: [view/base.ts:363](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L363)

Compute world-space bounds of all layer entries

#### Returns

`object`

##### min

> **min**: [`Vec3`](../type-aliases/Vec3.md)

##### max

> **max**: [`Vec3`](../type-aliases/Vec3.md)

##### size

> **size**: [`Vec3`](../type-aliases/Vec3.md)

##### center

> **center**: [`Vec3`](../type-aliases/Vec3.md)

##### maxExtent

> **maxExtent**: `number`

***

### transformPoint()

> `protected` **transformPoint**(`matrix`, `point`): [`Vec3`](../type-aliases/Vec3.md)

Defined in: [view/base.ts:395](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L395)

Transform a 3D point by a 4×4 column-major matrix

#### Parameters

##### matrix

`Float32Array`

##### point

[`Vec3`](../type-aliases/Vec3.md)

#### Returns

[`Vec3`](../type-aliases/Vec3.md)

***

### createOrthographicUniforms()

> `protected` **createOrthographicUniforms**(`scene`, `aspect`): `Float32Array`

Defined in: [view/base.ts:410](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L410)

Create orthographic scene uniform data (2D views).
View = translation by -target; projection = ortho with Y-flip.

#### Parameters

##### scene

`Scene`

##### aspect

`number`

#### Returns

`Float32Array`

***

### createPerspectiveUniforms()

> `protected` **createPerspectiveUniforms**(`scene`, `aspect`): `Float32Array`

Defined in: [view/base.ts:436](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L436)

Create perspective scene uniform data (3D views).
View = lookAt; projection = perspective with Y-flip.

#### Parameters

##### scene

`Scene`

##### aspect

`number`

#### Returns

`Float32Array`

***

### clampState()

> `protected` **clampState**(`state`): [`State`](../interfaces/State.md)

Defined in: [view/base.ts:489](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L489)

Post-control hook for views to clamp state (e.g. LOD safety caps).

The view-level LOD clamp is the canonical second tier of the three-tier LOD
design (DESIGN.md §LOD): control expresses semantic intent, view caps to
canvas / pyramid bounds, layer applies a final per-data backstop. Concrete
views typically delegate to `clampLodLevel`.

#### Parameters

##### state

[`State`](../interfaces/State.md)

#### Returns

[`State`](../interfaces/State.md)

***

### clampLodLevel()

> `protected` **clampLodLevel**(`state`): [`State`](../interfaces/State.md)

Defined in: [view/base.ts:500](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L500)

Canonical view-tier LOD clamp — narrows a manual LOD level to the
intersection of every layer's pyramid range. Returns the same state
reference unmodified when no clamp is needed (mode != manual, no tiled
layers, or value already in range), preserving `forward()`'s reference
equality short-circuit.

#### Parameters

##### state

[`State`](../interfaces/State.md)

#### Returns

[`State`](../interfaces/State.md)

***

### setOwner()

> **setOwner**(`galavi`): `void`

Defined in: [view/base.ts:524](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L524)

Bind this view to its owning Galavi instance (used for `requestRender`).

#### Parameters

##### galavi

[`Galavi`](Galavi.md)

#### Returns

`void`

***

### registerDOMEvents()

> `protected` **registerDOMEvents**(): `void`

Defined in: [view/base.ts:538](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L538)

Register standard DOM event handlers on the canvas. Called after mount.

#### Returns

`void`

***

### enableEvents()

> **enableEvents**(): `void`

Defined in: [view/base.ts:684](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L684)

#### Returns

`void`

***

### disableEvents()

> **disableEvents**(): `void`

Defined in: [view/base.ts:690](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L690)

#### Returns

`void`

***

### on()

> `protected` **on**(`event`, `handler`): `void`

Defined in: [view/base.ts:705](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L705)

#### Parameters

##### event

`string`

##### handler

`EventListener`

#### Returns

`void`

***

### forward()

> **forward**(`action`): `void`

Defined in: [view/base.ts:723](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L723)

#### Parameters

##### action

[`Action`](../interfaces/Action.md)

#### Returns

`void`

***

### getAxisMap()

> `protected` **getAxisMap**(): `undefined` \| \[`number`, `number`, `number`\]

Defined in: [view/base.ts:757](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/view/base.ts#L757)

Return the axis permutation for this view, or undefined for 3D views.

#### Returns

`undefined` \| \[`number`, `number`, `number`\]
