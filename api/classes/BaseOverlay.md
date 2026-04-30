[galavi](../globals.md) / BaseOverlay

# Class: `abstract` BaseOverlay

Defined in: [overlay/base.ts:39](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L39)

## Constructors

### new BaseOverlay()

> **new BaseOverlay**(): [`BaseOverlay`](BaseOverlay.md)

#### Returns

[`BaseOverlay`](BaseOverlay.md)

## Properties

### root?

> `protected` `optional` **root**: `HTMLDivElement`

Defined in: [overlay/base.ts:40](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L40)

## Methods

### bindView()

> **bindView**(`binding`): `void`

Defined in: [overlay/base.ts:47](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L47)

#### Parameters

##### binding

`OverlayBinding`

#### Returns

`void`

***

### mount()

> **mount**(`parent`): `void`

Defined in: [overlay/base.ts:51](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L51)

#### Parameters

##### parent

`HTMLElement`

#### Returns

`void`

***

### unmount()

> **unmount**(): `void`

Defined in: [overlay/base.ts:71](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L71)

#### Returns

`void`

***

### render()

> **render**(`state`): `void`

Defined in: [overlay/base.ts:78](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L78)

#### Parameters

##### state

[`State`](../interfaces/State.md)

#### Returns

`void`

***

### setOptions()

> **setOptions**(`opts`?): `void`

Defined in: [overlay/base.ts:95](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L95)

Update view-local presentation options at runtime. Options not understood
by the base overlay are forwarded to `onOptionsChanged` for subclasses.

#### Parameters

##### opts?

`Record`\<`string`, `unknown`\>

#### Returns

`void`

***

### configureRoot()

> `protected` **configureRoot**(`_root`): `void`

Defined in: [overlay/base.ts:104](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L104)

#### Parameters

##### \_root

`HTMLDivElement`

#### Returns

`void`

***

### onMount()

> `protected` **onMount**(`_root`, `_parent`): `void`

Defined in: [overlay/base.ts:106](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L106)

#### Parameters

##### \_root

`HTMLDivElement`

##### \_parent

`HTMLElement`

#### Returns

`void`

***

### onUnmount()

> `protected` **onUnmount**(): `void`

Defined in: [overlay/base.ts:108](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L108)

#### Returns

`void`

***

### onOptionsChanged()

> `protected` **onOptionsChanged**(`_opts`): `void`

Defined in: [overlay/base.ts:110](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L110)

#### Parameters

##### \_opts

`Record`\<`string`, `unknown`\>

#### Returns

`void`

***

### onHidden()

> `protected` **onHidden**(): `void`

Defined in: [overlay/base.ts:112](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L112)

#### Returns

`void`

***

### onRender()

> `abstract` `protected` **onRender**(`state`): `void`

Defined in: [overlay/base.ts:114](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L114)

#### Parameters

##### state

[`State`](../interfaces/State.md)

#### Returns

`void`

***

### getDisplayMode()

> `protected` **getDisplayMode**(): `string`

Defined in: [overlay/base.ts:116](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L116)

#### Returns

`string`

***

### getHostElement()

> `protected` **getHostElement**(): `undefined` \| `HTMLElement`

Defined in: [overlay/base.ts:120](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L120)

#### Returns

`undefined` \| `HTMLElement`

***

### getCanvas()

> `protected` **getCanvas**(): `undefined` \| `HTMLCanvasElement`

Defined in: [overlay/base.ts:124](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L124)

#### Returns

`undefined` \| `HTMLCanvasElement`

***

### getViewType()

> `protected` **getViewType**(): `undefined` \| `string`

Defined in: [overlay/base.ts:128](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L128)

#### Returns

`undefined` \| `string`

***

### getLayerIds()

> `protected` **getLayerIds**(): readonly `string`[]

Defined in: [overlay/base.ts:132](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L132)

#### Returns

readonly `string`[]

***

### isViewActive()

> `protected` **isViewActive**(): `boolean`

Defined in: [overlay/base.ts:136](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L136)

#### Returns

`boolean`

***

### isVisible()

> `protected` **isVisible**(`_state`?): `boolean`

Defined in: [overlay/base.ts:147](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L147)

Whether the overlay should currently render. The default honors the local
`visible` and `visibleWhenActive` flags. Subclasses MAY override to derive
visibility from `state` as well, but most overlays should treat visibility
as view-local presentation and let the view's controller drive it via
`setOptions({ visible })`.

#### Parameters

##### \_state?

[`State`](../interfaces/State.md)

#### Returns

`boolean`

***

### createLabel()

> `protected` **createLabel**(`variant`, `text`): `HTMLDivElement`

Defined in: [overlay/base.ts:151](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L151)

#### Parameters

##### variant

`OverlayLabelVariant`

##### text

`string` = `""`

#### Returns

`HTMLDivElement`

***

### positionRoot()

> `protected` **positionRoot**(`position`, `marginPx`): `void`

Defined in: [overlay/base.ts:158](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L158)

#### Parameters

##### position

`OverlayCornerPosition`

##### marginPx

`number`

#### Returns

`void`

***

### applyCornerPosition()

> `protected` **applyCornerPosition**(`element`, `position`, `marginPx`): `void`

Defined in: [overlay/base.ts:163](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L163)

#### Parameters

##### element

`HTMLElement`

##### position

`OverlayCornerPosition`

##### marginPx

`number`

#### Returns

`void`

***

### applyLabelStyle()

> `protected` **applyLabelStyle**(`element`, `variant`): `void`

Defined in: [overlay/base.ts:191](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L191)

#### Parameters

##### element

`HTMLElement`

##### variant

`OverlayLabelVariant`

#### Returns

`void`

***

### measureElement()

> `protected` **measureElement**(`element`): `object`

Defined in: [overlay/base.ts:232](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L232)

#### Parameters

##### element

`HTMLElement`

#### Returns

`object`

##### width

> **width**: `number`

##### height

> **height**: `number`

***

### clampToCanvas()

> `protected` **clampToCanvas**(`left`, `top`, `width`, `height`, `canvas`, `margin`): \[`number`, `number`\]

Defined in: [overlay/base.ts:247](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/overlay/base.ts#L247)

#### Parameters

##### left

`number`

##### top

`number`

##### width

`number`

##### height

`number`

##### canvas

`HTMLCanvasElement`

##### margin

`number`

#### Returns

\[`number`, `number`\]
