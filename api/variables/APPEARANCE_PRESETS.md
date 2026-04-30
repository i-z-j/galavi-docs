[galavi](../globals.md) / APPEARANCE\_PRESETS

# Variable: APPEARANCE\_PRESETS

> `const` **APPEARANCE\_PRESETS**: `object`

Defined in: [utils/colormaps.ts:180](https://github.com/i-z-j/galavi/blob/4e645c54aa740da0263fef23433662a7ddc09dd4/src/utils/colormaps.ts#L180)

## Type declaration

### gray

> `readonly` **gray**: `object`

#### gray.label

> `readonly` **label**: `"Gray"` = `"Gray"`

#### gray.description

> `readonly` **description**: `"Neutral grayscale for scalar image data."` = `"Neutral grayscale for scalar image data."`

#### gray.colormap

> `readonly` **colormap**: `"gray"` = `"gray"`

### red

> `readonly` **red**: `object`

#### red.label

> `readonly` **label**: `"Red"` = `"Red"`

#### red.description

> `readonly` **description**: `"Single-channel red ramp."` = `"Single-channel red ramp."`

#### red.colormap

> `readonly` **colormap**: `"red"` = `"red"`

### green

> `readonly` **green**: `object`

#### green.label

> `readonly` **label**: `"Green"` = `"Green"`

#### green.description

> `readonly` **description**: `"Single-channel green ramp."` = `"Single-channel green ramp."`

#### green.colormap

> `readonly` **colormap**: `"green"` = `"green"`

### blue

> `readonly` **blue**: `object`

#### blue.label

> `readonly` **label**: `"Blue"` = `"Blue"`

#### blue.description

> `readonly` **description**: `"Single-channel blue ramp."` = `"Single-channel blue ramp."`

#### blue.colormap

> `readonly` **colormap**: `"blue"` = `"blue"`

### cyan

> `readonly` **cyan**: `object`

#### cyan.label

> `readonly` **label**: `"Cyan"` = `"Cyan"`

#### cyan.description

> `readonly` **description**: `"Single-channel cyan ramp."` = `"Single-channel cyan ramp."`

#### cyan.colormap

> `readonly` **colormap**: `"cyan"` = `"cyan"`

### magenta

> `readonly` **magenta**: `object`

#### magenta.label

> `readonly` **label**: `"Magenta"` = `"Magenta"`

#### magenta.description

> `readonly` **description**: `"Single-channel magenta ramp."` = `"Single-channel magenta ramp."`

#### magenta.colormap

> `readonly` **colormap**: `"magenta"` = `"magenta"`

### yellow

> `readonly` **yellow**: `object`

#### yellow.label

> `readonly` **label**: `"Yellow"` = `"Yellow"`

#### yellow.description

> `readonly` **description**: `"Single-channel yellow ramp."` = `"Single-channel yellow ramp."`

#### yellow.colormap

> `readonly` **colormap**: `"yellow"` = `"yellow"`

### viridis

> `readonly` **viridis**: `object`

#### viridis.label

> `readonly` **label**: `"Viridis"` = `"Viridis"`

#### viridis.description

> `readonly` **description**: `"Perceptually uniform scalar preset."` = `"Perceptually uniform scalar preset."`

#### viridis.colormap

> `readonly` **colormap**: `"viridis"` = `"viridis"`

### inferno

> `readonly` **inferno**: `object`

#### inferno.label

> `readonly` **label**: `"Inferno"` = `"Inferno"`

#### inferno.description

> `readonly` **description**: `"High-contrast scalar preset."` = `"High-contrast scalar preset."`

#### inferno.colormap

> `readonly` **colormap**: `"inferno"` = `"inferno"`

### magma

> `readonly` **magma**: `object`

#### magma.label

> `readonly` **label**: `"Magma"` = `"Magma"`

#### magma.description

> `readonly` **description**: `"Warm scalar preset."` = `"Warm scalar preset."`

#### magma.colormap

> `readonly` **colormap**: `"magma"` = `"magma"`

### turbo

> `readonly` **turbo**: `object`

#### turbo.label

> `readonly` **label**: `"Turbo"` = `"Turbo"`

#### turbo.description

> `readonly` **description**: `"Vivid scalar preset."` = `"Vivid scalar preset."`

#### turbo.colormap

> `readonly` **colormap**: `"turbo"` = `"turbo"`

### ct-bone

> `readonly` **ct-bone**: `object`

#### ct-bone.label

> `readonly` **label**: `"CT Bone"` = `"CT Bone"`

#### ct-bone.description

> `readonly` **description**: `"Bright window for dense structures."` = `"Bright window for dense structures."`

#### ct-bone.colormap

> `readonly` **colormap**: `"gray"` = `"gray"`

#### ct-bone.contrastLimits

> `readonly` **contrastLimits**: \[`0.55`, `1`\]

### ct-soft-tissue

> `readonly` **ct-soft-tissue**: `object`

#### ct-soft-tissue.label

> `readonly` **label**: `"CT Soft Tissue"` = `"CT Soft Tissue"`

#### ct-soft-tissue.description

> `readonly` **description**: `"Mid-range window for soft-tissue inspection."` = `"Mid-range window for soft-tissue inspection."`

#### ct-soft-tissue.colormap

> `readonly` **colormap**: `"gray"` = `"gray"`

#### ct-soft-tissue.contrastLimits

> `readonly` **contrastLimits**: \[`0.08`, `0.42`\]

### angiography

> `readonly` **angiography**: `object`

#### angiography.label

> `readonly` **label**: `"Angiography"` = `"Angiography"`

#### angiography.description

> `readonly` **description**: `"Vessel-emphasized warm ramp."` = `"Vessel-emphasized warm ramp."`

#### angiography.color

> `readonly` **color**: `"#FFB347"` = `"#FFB347"`

#### angiography.contrastLimits

> `readonly` **contrastLimits**: \[`0.72`, `1`\]

### mri-soft-tissue

> `readonly` **mri-soft-tissue**: `object`

#### mri-soft-tissue.label

> `readonly` **label**: `"MRI Soft Tissue"` = `"MRI Soft Tissue"`

#### mri-soft-tissue.description

> `readonly` **description**: `"Broad grayscale window for MRI-style volumes."` = `"Broad grayscale window for MRI-style volumes."`

#### mri-soft-tissue.colormap

> `readonly` **colormap**: `"gray"` = `"gray"`

#### mri-soft-tissue.contrastLimits

> `readonly` **contrastLimits**: \[`0.12`, `0.82`\]

### simulation-scalar

> `readonly` **simulation-scalar**: `object`

#### simulation-scalar.label

> `readonly` **label**: `"Simulation Scalar"` = `"Simulation Scalar"`

#### simulation-scalar.description

> `readonly` **description**: `"Colorful scalar preset for simulation fields."` = `"Colorful scalar preset for simulation fields."`

#### simulation-scalar.colormap

> `readonly` **colormap**: `"turbo"` = `"turbo"`

#### simulation-scalar.contrastLimits

> `readonly` **contrastLimits**: \[`0.05`, `0.95`\]
