# Lasa · 菲律宾美食起源地图

131 道菲律宾菜和小吃，标出它们从哪里来、谁做出来的、为什么这么做、怎么在家做。中英双语，浅色和深色。

线上：https://jyb635050-ai.github.io/ph-food-map/

双击 `index.html` 即可打开，不需要联网，也没有构建步骤。

## 文件

| 文件 | 内容 |
| --- | --- |
| `data-luzon.js`、`data-south.js` | 菜品数据，双语字段写成 `中文|English` |
| `data-luzon-2.js`、`data-south-2.js` | 2027 年 1 月补充的 82 道菜，格式相同 |
| `photos/`、`photos.js` | 菜品照片（大图 800×600，`s/` 里是 160×160 小图），以及作者、授权、说明 |
| `art.js` | 地图装饰的 SVG 插画 |
| `map.js`、`app.js`、`style.css` | 地图、界面逻辑、样式 |
| `geo.js` | 省界数据，由 `tools/build_geo.py` 生成 |
| `vendor/` | MapLibre GL 本地副本 |

## 加一道菜

1. 在数据文件里照现有条目加一条。`k` 是起源类型：`named` 有名有姓，`open` 说法不一，`folk` 没有单一发明者。
2. 用同一个 `id` 命名，在 `photos/` 放大图，在 `photos/s/` 放小图，并在 `photos.js` 写上作者、授权和来源页。只用允许转载的照片。
3. `src` 至少写一条来源。查不到发明者就写 `folk`，不要编名字。

## 内容说明

- 多数传统菜没有可查的发明者，页面上会直接写明。
- 民间做法的图钉落在公认的代表产地，不代表精确的发明地点。
- 做法是整理出来的家常版，没有逐道试做，也不是创始店的原配方。
- 照片都是开放授权作品，作者和授权写在各菜品页，改动只有裁切和缩小。有几道菜没有可转载的照片，用了相近的实拍，页面上会写明（`photos.js` 里的 `note`）。
- 附近的图钉会叠成一盘，数字是道数，点开会放大。

## 重新生成地图

```bash
python3 tools/build_geo.py ../ph-gov-map/data/geo.js ../ph-ferry-map/geo.js ../ph-gov-map/tools/zh.py
```
