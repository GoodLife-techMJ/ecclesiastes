# 傳道書：日光之下

走進傳道書的像素體驗遊戲（HD-2D 風格）。你是一位旅人，跟著傳道者在日光之下走一天。日頭出來，日頭落下；江河往海裡流，海卻不滿。他蓋過大房子，堆過金銀，追過風；東西一樣一樣化成霧氣，桌上的一塊餅、身邊的一個人、早晨的一道光，卻留了下來。每走完一章，天上的日頭就往前移一個時辰，十二章，十二個時辰。經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/ecclesiastes/**

![遊戲畫面](cover.jpg)

所有書卷：[聖經目錄](https://goodlife-techmj.github.io/bible/)
前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)、[士師記](https://goodlife-techmj.github.io/judges/)、[路得記](https://goodlife-techmj.github.io/ruth/)、[撒母耳記上](https://goodlife-techmj.github.io/1-samuel/)、[撒母耳記下](https://goodlife-techmj.github.io/2-samuel/)、[列王紀上](https://goodlife-techmj.github.io/1-kings/)、[列王紀下](https://goodlife-techmj.github.io/2-kings/)、[歷代志上](https://goodlife-techmj.github.io/1-chronicles/)、[歷代志下](https://goodlife-techmj.github.io/2-chronicles/)、[以斯拉記](https://goodlife-techmj.github.io/ezra/)、[尼希米記](https://goodlife-techmj.github.io/nehemiah/)、[以斯帖記](https://goodlife-techmj.github.io/esther/)、[約伯記](https://goodlife-techmj.github.io/job/)、[詩篇](https://goodlife-techmj.github.io/psalms/)、[箴言](https://goodlife-techmj.github.io/proverbs/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 已經做好的

全卷 12 章、222 節都走得到。

- 第一章「日光之下」
- 第二章「我手所經營的」
- 第三章「定時」
- 第四章「三股合成的繩子」
- 第五章「謹慎腳步」
- 第六章「如影兒經過」
- 第七章「終局和起頭」
- 第八章「發光的臉」
- 第九章「歡歡喜喜吃你的飯」
- 第十章「一點愚昧」
- 第十一章「撒在水面」
- 第十二章「記念造你的主」

## 帶學生讀之前

有幾章寫受人欺壓的眼淚、年老和離世，也有「死比活著好」這樣灰心的話。經文照原樣呈現，畫面用影子、燈、霧氣和星表示，不畫受傷和死去的人；這些章開始前也會先提醒。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`actors.js`、`narrate.js`、`visions.js`、`handy.js`：各章共用的舞台零件和說書方式
- `js/undersun.js`：日頭走過的十二個時辰、化成霧氣的東西、四季的樹、捕風、年老的房子
- `js/preacherthings.js`：日頭、季節樹、杏樹、銀鍊和金罐、水輪、日晷、三股的繩子、小城和營壘
- `js/shiloh.js`、`philistia.js`、`kingdom.js`、`elah.js`、`wild.js`：約櫃、牛車、人群、巨人、曠野和山洞
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`regalia.js`、`cast.js`、`places.js`：像素圖、器物、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
