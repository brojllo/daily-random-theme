# Daily Random Theme (Millennium Plugin)

A lightweight Millennium plugin for Steam that automatically picks a random installed theme once a day (or on every startup, configurable).

## Features
- **Daily or per-startup rotation:** Choose between once per day or every Steam launch.
- **Theme filter in Millennium Settings:** Enable or exclude any installed theme directly from **Millennium → Daily Random Theme**.
- **Manual roll button:** Pick a new random theme immediately for the next Steam restart.

## Note on how Millennium applies themes
Millennium loads the active theme very early during Steam startup. When the plugin selects a new theme, it updates `activeTheme` in Millennium's configuration so the new theme appears on the next Steam launch/restart.
