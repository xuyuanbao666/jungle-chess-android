<h1 align="center">斗兽棋 · Jungle Chess</h1>

<p align="center">蓝方先手，选中棋子查看合法走法。攻进对手的兽穴，或利用自己门前的陷阱反击。</p>

<p align="center">
  <a href="web/jungle.html">棋盘文件</a> &nbsp;·&nbsp; <a href="https://github.com/xuyuanbao666/jungle-chess-android/actions/workflows/checks.yml">规则测试</a> &nbsp;·&nbsp; <a href="https://github.com/xuyuanbao666/jungle-chess-android/actions/workflows/release-candidate.yml">Android 构建</a> &nbsp;·&nbsp; <a href="README.en.md">English</a>
</p>

<p align="center">
  <img src="docs/readme/den.svg" width="100%" alt="红方兽穴与三个陷阱的相对位置，红方自己的陷阱位于兽穴左、右与正前方。">
</p>

上图截取红方底线附近的三排。兽穴在正中，左右和正前方各有一个陷阱。**陷阱归属看棋盘位置**，红方的陷阱只帮助红方吃子。

## 第一盘怎么走

下载仓库，用浏览器打开 [web/jungle.html](web/jungle.html)。选人机模式时你执蓝，选择双人则在同一块屏幕上交替走棋。点自己的棋子，黄格表示可移动，红格表示可吃子。

| 局面 | 这份实现的判定 |
| --- | --- |
| 普通陆地 | 每回合向上、下、左、右移动一格。同级可吃，强者可吃弱者 |
| 大小顺序 | 象、狮、虎、豹、狗、狼、猫、鼠，等级从 8 到 1 |
| 鼠与象 | 鼠能吃象。只有鼠可以入河，象无法进入河中吃鼠 |
| 河岸 | 河里的鼠可以吃岸上的鼠。狮虎沿陆路行走 |
| 陷阱 | 敌子进入你方陷阱后，你方任意可到达的棋子都能吃它 |
| 终局 | 攻入对方兽穴、吃光对方棋子或使对方无合法走法 |

## 验证陷阱归属

```sh
node tests/test_jungle.js
```

[测试脚本](tests/test_jungle.js) 对照红方陷阱、蓝方陷阱和普通陆地的吃子结果。规则实现见 [棋盘文件](web/jungle.html) 中的 `trapOwner`、`canEat` 与 `movesFrom`。仓库中旧 APK 尚未包含陷阱归属修复，请使用网页文件或重新构建。

## 构建 Android 测试包

Android 入口在 [MainActivity](android/src/com/jungle/chess/MainActivity.java)，通过 WebView 加载本地资源。[清单](android/AndroidManifest.xml) 指定最低 API 21、目标 API 34。

有两套构建环境可以选择。

- **标准 Android SDK**　按 [候选构建工作流](.github/workflows/release-candidate.yml) 使用平台 34 与 Build Tools 34.0.0，查看资源打包、DEX、对齐、签名和安装检查。
- **已有 Debian 工具目录**　在 Bash 环境执行 [build.sh](build.sh)。脚本默认使用下表中的目录布局，需要 JDK、aapt、zip、zipalign、R8 与 apksigner。首次执行前先核对路径。

```sh
OUT="$PWD/jungle-chess-local.apk" bash build.sh
```

<details>
<summary>查看构建路径与签名选项</summary>

| 变量 | 默认位置或用途 |
| --- | --- |
| `SDK` / `DR` | `/root/androidbuild` 与 `$SDK/debroot` |
| `AJAR` / `R8` | `$SDK/platform/android.jar` 与 `$SDK/r8.jar` |
| `JAVA_HOME` | 默认指向 `$DR/usr/lib/jvm/java-21-openjdk-arm64` |
| `APKSIGNER` | `$DR/usr/lib/android-sdk/build-tools/debian/apksigner.jar` |
| `KS` / `KS_ALIAS` / `KS_PASS` | 本地签名文件、别名和口令。不要提交签名材料 |
| `OUT` | 默认写入 `releases/jungle-chess.apk`。上面的命令改用独立文件名 |

</details>

[Android 构建记录](https://github.com/xuyuanbao666/jungle-chess-android/actions/workflows/release-candidate.yml) 的成功运行可能附带测试 APK、校验文件和模拟器截图。构建产物有保留期限。每次构建使用临时证书，覆盖安装可能失败。

## 许可

原项目声明采用 MIT 许可。
