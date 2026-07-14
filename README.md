# EAW FOC Changes Mod

A custom mod for **Star Wars: Empire at War - Forces of Corruption** that adds new units, structures, and gameplay enhancements to expand the vanilla game experience.

## Overview

This mod introduces several new additions to Star Wars Empire At War - Forces of Corruption, including powerful new starships and support structures. The mod maintains balance while providing fresh strategic options for both the Rebellion and the Empire.

## Features

### New Heroes
- **Colonel Wulff Yularen** - A veteran commander from the Clone Wars, and head of the ISB. Colonel Yularen brings decades of strategic command to the Imperial fleet, commanding The Resolute, an enhanced Venator-class Star Destroyer.

### New Units
- **Venator-class Star Destroyer** - Heavy attack cruiser from The Clone Wars, formerly commanded by Jedi Generals featuring massive hangars, which provide significant starfighter support, making it perfect for escorting larger capital ships. Garrison includes:
  - **Empire Y-Wings** - New Empire fighter variant with specialized bombing capabilities
  - **Empire V-Wings** - New Empire fighter variant

### Changes to Existing Units
- **Home One and Mon Calamari Cruisers** - Now equipped with a hangar to deploy star fighters
- **Arc Hammer** - Now appears larger, and has more firepower.

### Minor Tweaks
- Grand Admiral Thrawn's Star Destroyer has been renamed from `Admonitor` to `Chimaera`.
- The planet `Mon Calamari` has been renamed to `Mon Cala`
- Darth Vader and Emperor Palpatine's Lightsaber's now use the Sith Lightsaber SFX
- Luke Skywalker and Yoda's now use the Green Lightsaber SFX

### Temp Changes - To be removed
- Empire Turbo Laser turrets are cheap
- Empire ATAT units are cheap

### Modified Game Files

The mod includes carefully configured XML modifications for:
- Ship hardpoints and weapons systems
- Container definitions for unit organization
- Faction configurations and unit availability
- Game object definitions and properties
- Campaign balance adjustments

## Installation

1. Create a Mods folder in your Star Wars: Empire at War - Forces of Corruption data directory.
2. Place the `EAW_FOC_Changes_Mod` folder into the `Mods` folder.
3. Launch the game.
4. When the game launches, and you see the main menu, select `Options` > `Mods` then select the Mod from the menu shown.

## File Structure

```
Data/
├── XML/                    # Game configuration files
├── Models/                 # 3D model assets
├── Textures/               # Unit and structure textures
├── Art/                    # Artwork and UI assets
├── Audio/                  # Sound effects
├── Shaders/                # Game shader files
└── SFX/                    # Visual effects
```

## Configuration Files

Key XML files modified by this mod:
- `Factions.xml` - Faction definitions and unit availability
- `GameObjectFiles.xml` - Core game object references
- `Hardpoints.xml` - Ship weapon hardpoint configurations
- `MOD_Containers.xml` - Unit container definitions
- `MOD_Hardpoints_*.xml` - Specific hardpoint configurations for new units
- `CAMPAIGNS_UNDERWORLD_GC.xml` - Campaign mode adjustments

## Compatibility

- **Game Version:** Star Wars: Empire at War - Forces of Corruption
- **Multiplayer:** Mod works in single-player campaigns and skirmish modes

## Notes

- This mod includes temporary test files and experimental configurations in the `Test` and `OLD` directories
- Some files are generated automatically (see `Generate-Game-Objects-File.ts`)
- The included `eaw-texteditor.exe` utility can be used for editing game text files

## Credits

Custom mod created for enhanced Forces of Corruption gameplay.

## Disclaimer

This is a community mod and is not affiliated with Petroglyph Games or LucasArts. Use at your own risk.