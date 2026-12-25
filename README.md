<p align="center">
  <img src="site/img/logo-palm-beach.png" width="96" height="96" alt="">
</p>

<h1 align="center">Arcadia Launcher</h1>

<p align="center">
  <b>A free game launcher and library for Windows 10 and 11 that puts all your PC games in one place.</b><br>
  Steam, Epic Games, GOG, Ubisoft Connect, itch.io, Xbox, EA, Battle.net, emulators, and any game you add yourself. 37 themes. No account needed.
</p>

<p align="center">
  <a href="https://github.com/ArcadiaLauncher/Arcadia/releases/latest/download/Arcadia.exe"><b>Download Arcadia.exe</b></a> ·
  <a href="https://arcadia-launcher.vercel.app">Website</a> ·
  <a href="https://arcadia-launcher.vercel.app/themes">All 37 themes</a> ·
  <a href="https://arcadia-launcher.vercel.app/whats-new">What's new</a> ·
  <a href="https://github.com/ArcadiaLauncher/Arcadia/issues">Report a problem</a>
</p>

![Arcadia's home page: the game played last with a Play button, and the library below it](site/img/home-palm-beach.webp)

<p align="center"><sub>The games in these pictures are made up.</sub></p>

## Contents

- [Install it](#install-it)
- [What it does](#what-it-does)
- [Which games it finds](#which-games-it-finds)
- [Keyboard and controller](#keyboard-and-controller)
- [Privacy](#privacy)
- [Updating](#updating)
- [Removing it](#removing-it)
- [If something goes wrong](#if-something-goes-wrong)
- [What it can't do yet](#what-it-cant-do-yet)

## Install it

You need Windows 10 or 11. Arcadia is one file of about 22 MB. There's no installer, and you don't need Python or anything else.

1. **Download [Arcadia.exe](https://github.com/ArcadiaLauncher/Arcadia/releases/latest/download/Arcadia.exe).** This link always gets the newest version.
2. **Keep the file if your browser asks.** The words can differ a little from one version to the next.

   | Browser | What to click |
   | --- | --- |
   | Edge | Point at the file in the downloads list, then **…** > **Keep** > **Show more** > **Keep anyway** |
   | Chrome | Open the downloads list, click the file, and choose to **keep** or **download** it anyway |
   | Firefox | Open the downloads list, click the arrow beside the file, then **Allow download** |
   | Opera | Choose to **keep** the file in the downloads list |

3. **Move it to a folder where it can stay,** such as a new one in Documents. Don't use Program Files, because Arcadia couldn't update itself there.
4. **Open it.** Windows shows a blue window, "Windows protected your PC". Click **More info**, then **Run anyway**. It asks only the first time.
5. **Play.** Arcadia finds your games by itself. To add any other game, drop its .exe onto the window.

Tip: right-click Arcadia on the taskbar and pin it, so you find it again.

<details>
<summary><b>Why does Windows warn me?</b></summary>

Windows knows a program by its signature or by how many people use it. Arcadia has no paid signature, and it's young. The warning means "unknown", not "virus found". Only click past it for a file you got from this page or from [Arcadia's website](https://arcadia-launcher.vercel.app).

</details>

<details>
<summary><b>There's no "Run anyway"</b></summary>

Click **More info** first. If the button still isn't there, your PC probably has Smart App Control switched on. It blocks programs without a signature, so Arcadia can't start there.

</details>

<details>
<summary><b>Check that the file is the real one</b></summary>

Open PowerShell in the folder with the file and run:

```powershell
Get-FileHash .\Arcadia.exe
```

The result must match `Arcadia.exe.sha256` in the [newest release](https://github.com/ArcadiaLauncher/Arcadia/releases/latest). Capital and small letters don't matter.

</details>

## What it does

### Your library

![The library page with twelve games and filters](site/img/library.webp)

- **Everything together:** filter by shop, by what's installed or by status, and sort and search.
- **It keeps itself up to date:** games you install, update or remove show up while Arcadia is open.
- **Sort your games out:** favourites, ratings, tags, collections, notes, and a status such as Want to Play or Finished.
- **Can't decide?** Pick for me chooses a game for you, and For You suggests new ones based on what you play.
- **Library Health** finds games that can't start, doubles and missing covers, and suggests a fix.

### Your look

[![Arcadia in twelve of its themes](site/img/themes-wall.webp)](https://arcadia-launcher.vercel.app/themes)

- **37 themes,** from quiet dark ones to moving beaches, snow and northern lights.
- **Try before you keep:** click a theme and all of Arcadia wears it. Apply it or go back.
- **Make your own:** change colours, fonts, shapes, backgrounds, effects, sounds, the sidebar and the home page. Or describe a theme in a few words.
- **Swap looks:** save themes and profiles as files and share them.
- **Changes with the day,** if you like: one theme for the morning and another for the night.

### Big Screen

![Big Screen with one large game picture, a row of covers and the start of the next row](site/img/big.webp)

A full-screen view with large covers for the couch, made for a controller or the arrow keys. You choose which rows of games it has and in what order.

### And more

| | |
| --- | --- |
| **Playtime and stats** | Counts the time of games you start from Arcadia, and shows your most played games, hours per shop, biggest games on disk and a calendar of the days you played. |
| **Your year in games** | A look back over the whole screen that you can save as pictures. |
| **Safe saves** | Suggests where each game keeps its saves. Once you say yes, it backs them up before you play and after you quit, and puts one back when you ask. |
| **Copies of Arcadia** | Your library, hours, notes and look in one file a day. Put one back, or take it to another PC. |
| **Tidy by itself** | Deletes old copies and save backups. The newest three of each always stay, and you choose the age and the size, or switch it off. |
| **Screenshots** | All of them on one page, by month and by game. |
| **Achievements** | Your Steam achievements on each game's page, and lists Steam no longer keeps on your PC brought back when you ask. |
| **Mods** | Find and install mods for hundreds of games from Thunderstore, plus Kerbal Space Program and Geometry Dash. Arcadia brings what a mod needs and removes exactly what it installed. Games that need a mod manager to start, such as Palworld, Astroneer and Balatro, start with their mods from Arcadia. |
| **Emulators** | Shows your own console games next to your PC games. It knows 24 emulators and fills in their settings. You bring the emulator and the games. |
| **Friends** | Swap a code, see what each other is playing and send invites. Off until you switch it on. |
| **Discord** | Shows what you're playing on your profile. Off until you set it up. |
| **Downloads** | One page with progress, speed and time left for Steam's downloads, new games from Epic and Arcadia's own. Arcadia's taskbar button shows how far it is. |
| **Out of the way** | Rests in the tray, and keeps launcher windows small while a game starts. |
| **Free games** | Shows what Epic is giving away this week. |

## Which games it finds

| From | Found by itself | How it starts |
| --- | --- | --- |
| Steam | Yes | Through Steam |
| Epic Games | Yes | Through Epic's launcher |
| Ubisoft | Yes | Through Ubisoft Connect |
| GOG, itch | Yes | From Arcadia |
| Xbox app, EA app | Yes, new in 2.0 | From Arcadia |
| Battle.net | Yes, new in 2.0 | Through Battle.net |
| Your own games | Drop the .exe onto the window once | Directly |
| Emulator games | After you add the emulator in Settings > Library | Through the emulator |

Arcadia doesn't replace Steam, Epic or the other launchers. Keep them installed: they still handle your sign-in, downloads and updates.

## Keyboard and controller

| Keys | What they do |
| --- | --- |
| Arrow keys, Enter | Choose a game and play it |
| Shift+Enter | Open the game's page |
| Ctrl+Alt+Home | Open Arcadia from any program, or put it away again |
| Ctrl+F | Search your games |
| Ctrl+K | Quick launch: type a game or a setting and press Enter |
| Ctrl+1 to Ctrl+8 | Go to a page |
| Ctrl+R | Pick a random game |
| Ctrl+B | Pick from Want to Play |
| Ctrl+, | Find a setting |
| Ctrl+Shift+F | Focus Mode: hide everything but your games |
| F1 | Show all shortcuts. Click one to change it. |

With an Xbox-style controller, the stick or D-pad moves, A plays, B goes back, X opens the game's page or a theme's menu, Y marks a favourite, and LB and RB change the page.

## Privacy

There's no account, no tracking and no advertising. Your library, playtime and notes are stored only on your PC, in `%LOCALAPPDATA%\Arcadia`. Arcadia goes online for these things:

| When | Where | What it sends |
| --- | --- | --- |
| Looking for covers and game details | Steam's store | The game's name or its Steam number |
| Suggesting games in For You | Steam's public charts | No personal details |
| Checking for a new version | GitHub | Nothing about you or your games |
| Showing this week's free games | Epic's store | Nothing about you or your games |
| Looking for mods | Thunderstore, SpaceDock, Geode, Steam | Which game or mod you're looking at |
| Bringing back achievement lists, only when you click for it | Steam's website | Your public Steam profile number |
| Friends, only if you switch it on | [ntfy.sh](https://ntfy.sh), a public relay | Your display name, your friend code, the game you're playing, and invites |

As with any website, those services also see your internet address.

## Updating

Arcadia looks for a new version when it starts and every 6 hours after that. It shows what's new and asks first. If you say yes, it downloads the new version, checks that the file is intact, and opens again. Your library and settings stay.

## Removing it

In Arcadia, open **Settings > General** and choose **Uninstall Arcadia**. You can also find Arcadia in Windows' own list, under **Settings > Apps > Installed apps**.

- **What goes:** `Arcadia.exe`, its shortcuts, and starting with Windows.
- **Only if you say so:** your library, playtime and settings. Leave that off, and Arcadia finds them again when you come back.
- **What always stays:** every game with its saves and mods, games friends sent you, and backups of your saves.

Arcadia 1.16.0 and older have no uninstaller. There, quit Arcadia from its icon by the clock and delete `Arcadia.exe`.

## If something goes wrong

[Open an issue](https://github.com/ArcadiaLauncher/Arcadia/issues) and say what you did, what happened, and which version you have. You need a GitHub account for that, and everyone can read what you write.

Arcadia keeps an error log: Settings > General > **Open error log**. The names of your games, folders and friend codes are left out of it, but have a look before you post it.

## What it can't do yet

- Finding games from the Xbox app, the EA app and Battle.net is new and has only been tested with sample files so far. Only installed games show up.
- For many games Arcadia finds no folder with saves. You can choose it yourself.
- Backups stay on your PC. If its drive breaks, they're gone too, so keep a copy of Arcadia on another drive (Settings > General).
- It runs only on Windows.
- Time you play without starting the game from Arcadia isn't counted. Hours that Steam counts still show.
- When Epic updates a game you already have, Arcadia can't show how far it is. Showing Epic's downloads is new and has only been tested with sample files so far.
- Emulator and controller support are new and haven't been tried with many devices. Starting games such as Palworld with their mods is new too, and hasn't been tried with every game yet. If something is off, please [tell us](https://github.com/ArcadiaLauncher/Arcadia/issues).

## About this repository

Arcadia is free to use, but its source code isn't public. This repository holds the [releases](https://github.com/ArcadiaLauncher/Arcadia/releases) and the website: `site/` has the pages, and `vercel.json` has the settings Vercel publishes them with.

<sub>Arcadia isn't connected with Valve, Epic Games, GOG, Ubisoft, itch, Microsoft, Electronic Arts or Blizzard. Their names belong to them.</sub>
