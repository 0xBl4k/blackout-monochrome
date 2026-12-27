# Blackout Monochrome

![Blackout Monochrome icon](assets/icon.png)

A **pure-black (`#000000`)**, grayscale-only Visual Studio Code theme that prioritizes readable syntax across languages while keeping editor surfaces black.

**Current version:** `1.5.1` · **License:** MIT

## Features
<img width="1920" height="1047" alt="Screenshot_20261228_010913" src="https://github.com/user-attachments/assets/d2f9ac94-6db5-4737-8c29-8c671f159ee3" />

- Pure-black VS Code UI surfaces: editor, tabs, sidebar, panels, terminal, menus, settings, command palette, hover, and IntelliSense.
- Distinct grayscale contrast for **keywords, function declarations, function calls, types, numbers, strings, variables, and comments**.
- Bright number literals versus muted string literals, without hue-based highlighting.
- Optional bold `TODO`, `FIXME`, `BUG`, `HACK` comments and executable `#!` shebang lines.
- Monochrome IntelliSense, completion icons, parameter hints, and documentation popups.
- Works with Python, C/C++, Java, JavaScript/TypeScript, and other languages that supply TextMate/semantic highlighting.
<img width="409" height="93" alt="Screenshot_20261228_011325" src="https://github.com/user-attachments/assets/d03eec0e-7415-43ff-bbe0-84b08b5e10c1" />


## Install

1. Download [`dist/blackout-monochrome-1.5.1.vsix`](dist/blackout-monochrome-1.5.1.vsix).
2. In VS Code open the Command Palette (`Ctrl+Shift+P`) and choose **Extensions: Install from VSIX...**.
3. Select the file, then open **Preferences: Color Theme** (`Ctrl+K Ctrl+T`) and choose **Blackout Monochrome**.
4. Run **Developer: Reload Window** if necessary.

Alternatively, from a local checkout run:

```bash
code --install-extension dist/blackout-monochrome-1.5.1.vsix
```

## Options

Optional `settings.json` entries:

```json
{
  "workbench.colorTheme": "Blackout Monochrome",
  "blackoutMonochrome.highlightTODO": true,
  "blackoutMonochrome.highlightShebang": true
}
```

## Customize

- Syntax and UI colors: [`themes/blackout-monochrome-color-theme.json`](themes/blackout-monochrome-color-theme.json).
- TODO and shebang decorators: [`extension.js`](extension.js).
- Extension metadata and settings contributions: [`package.json`](package.json).

Pure-black applies to VS Code's theme-controlled surfaces; operating-system window decorations and some extension webviews may use their own styling. Search matches, selected items, focused list rows, and outlines intentionally use temporary grayscale contrast so they remain visible.

## Development

From a checkout, open this directory with VS Code, then press **F5** to launch the extension development host. Test your syntax highlighting and suggestions using language extensions (for example Python or C/C++).

To package a new version, update `package.json` and run the VS Code extension packaging tool (`vsce`):

```bash
npx --yes @vscode/vsce package
```

## License

MIT. See [LICENSE](LICENSE).

## v1.5.0: focused TODO markers

The entire comment no longer becomes bright and bold. Only the marker word is emphasized:

```cpp
// TODO actually solve the meaning of life
// FIXME handle file errors
```

The marker words are bold light gray (`#DCDCDC`), and the `//` plus all other comment text stay in the original dim gray (`#777777`). This behavior is provided by the extension's VS Code editor decorations, not by the color theme JSON alone. Disable it with `"blackoutMonochrome.highlightTODO": false`.

Supports the usual `//`, `#`, `/*`, `--`, `;`, `*` and `<!--` comment marker prefixes. Shebang styling is unchanged.
