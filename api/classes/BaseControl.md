[galavi](../globals.md) / BaseControl

# Class: `abstract` BaseControl

Defined in: [control/base.ts:27](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/control/base.ts#L27)

## Constructors

### new BaseControl()

> **new BaseControl**(`id`): [`BaseControl`](BaseControl.md)

Defined in: [control/base.ts:33](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/control/base.ts#L33)

#### Parameters

##### id

`string`

#### Returns

[`BaseControl`](BaseControl.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [control/base.ts:28](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/control/base.ts#L28)

***

### navMode?

> `readonly` `optional` **navMode**: `"orbit"` \| `"fly"`

Defined in: [control/base.ts:31](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/control/base.ts#L31)

If set, this control is a nav control for the given navigation mode.

## Methods

### handle()

> `abstract` **handle**(`action`, `state`): [`State`](../interfaces/State.md)

Defined in: [control/base.ts:37](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/control/base.ts#L37)

#### Parameters

##### action

[`Action`](../interfaces/Action.md)

##### state

[`State`](../interfaces/State.md)

#### Returns

[`State`](../interfaces/State.md)
