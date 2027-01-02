<h1 align="center">Jungle Chess</h1>

<p align="center">Reach the opposing den in a touch-friendly board game with local solo and two-player modes.</p>

<p align="center">
  <a href="web/jungle.html">Board file</a> &nbsp;·&nbsp; <a href="https://github.com/xuyuanbao666/jungle-chess-android/actions/workflows/checks.yml">Rule tests</a> &nbsp;·&nbsp; <a href="https://github.com/xuyuanbao666/jungle-chess-android/actions/workflows/release-candidate.yml">Android builds</a> &nbsp;·&nbsp; <a href="README.md">简体中文</a>
</p>

<p align="center">
  <img src="docs/readme/den.svg" width="100%" alt="Detail of the red side. Three gold traps cover the two squares beside the den and the square immediately below it.">
</p>

## Start a local game

Download the repository and open [web/jungle.html](web/jungle.html) in a browser. The game runs locally. GitHub shows the HTML source when you follow the file link.

Blue moves first. Tap a piece, then a highlighted destination. Yellow marks a move and red marks a capture. Reach the enemy den, capture every opposing piece or leave the other side with no legal move.

The board uses one-square orthogonal moves. Stronger animals can take weaker ones and equal ranks can capture each other. Only rats enter water, and a rat can capture an elephant. This implementation keeps lions and tigers on land.

The three highlighted traps belong to red. When a blue piece steps onto a red trap, any red piece that can reach it can make the capture. The test checks both sides and ordinary land.

## Check the current rules

```sh
node tests/test_jungle.js
```

## Android builds

The committed `releases/jungle-chess.apk` predates the latest fixes. Use the HTML file for the current rules or build the WebView app from source. [Candidate runs](https://github.com/xuyuanbao666/jungle-chess-android/actions/workflows/release-candidate.yml) use a temporary test certificate. Artifacts can expire, and updates signed with a different key may fail to install over an older build.

The [workflow](.github/workflows/release-candidate.yml) shows the Android SDK 34 build. For the Debian tool layout in [build.sh](build.sh), set the local paths described in the [Chinese guide](README.md) and run the following command in Bash. Keep signing credentials out of Git.

```sh
OUT="$PWD/jungle-chess-local.apk" bash build.sh
```

The original README declares the MIT license.
