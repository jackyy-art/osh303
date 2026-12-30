# 第 1 夜美术、音频资产清单与 AI 生成 Prompt 手册

> **V1.0 历史参考 · 已由 V1.1 提案取代**　现行生产规格见 [06 微缩场景角色与镜头](06-微缩场景角色与镜头.md)。保留编号、情绪、拟音和对白资料。旧手绘提示词仅供概念稿，背景与立绘改为三维场景和动作。旧预算、解锁条件与效果预测停用。 [逐项评审](04-策划评审与调研.md)

> **所属项目**：《嘘！别吵醒他们：303 深夜声控潜行》（`SHHH! DORM 303`）  
> **文档版本**：V1.0（2026-12-30）  
> **目标受众**：美术 / 音频 / AI 资产生产 / 宣发封面制作  
> **关联文档**：[01-游戏设计策划方案-V1.0.md](./01-游戏设计策划方案-V1.0.md) ｜ [02-第1夜-凌晨两点的红烧牛肉面-数值与逐秒脚本.md](./02-第1夜-凌晨两点的红烧牛肉面-数值与逐秒脚本.md)

---

## 1. 统一美术风格圣经与 Toy 包体预算

### 1.1 美术风格锚点
* **画风定位**：**暗夜高反差中式校园手绘漫画微恐风**（对标《奶茶别洒！》的手绘清爽辨识度 + 《夜班电梯》的压抑光影质感，严禁廉价 3D 塑料感与油腻高光）。
* **核心色板（HEX）**：
  - 深夜底色（阴影蓝黑）：`#0D1321` / `#162038`
  - 走廊微光（诡异冷青）：`#3A6B6E`
  - 手机手电/暖黄泡面光：`#F6C453` / `#FFE194`
  - 宿管手电（刺眼冷白）：`#EAF6FF`
  - 吹气安全绿区：`#3EE59B`
  - 预警黄区 / 危险红区：`#FFB703` / `#FF3B4E`
  - 红头文件通报印章红：`#C92A2A`

### 1.2 第 1 夜 Toy 包体预算表（确保首屏 1.5 秒秒开）

| 资产类别 | 数量 | 格式规范 | 体积预算 | 优化要求 |
| :--- | :---: | :--- | :---: | :--- |
| 场景背景（`BG-01~05`） | 5 张 | WebP（质量 82%，`750×1334`） | `~0.85 MB` | 首屏先加载 `BG-01/02`，其余按幕预加载 |
| 角色立绘与突脸（`CHAR-01~13`） | 13 张 | 透明底 WebP（`600×900` ~ `750×1100`） | `~2.20 MB` | 突脸图采用高对比线条，减少噪点以压缩体积 |
| 泡面与关键道具（`PROP-01~10`） | 10 张 | 透明底 WebP（`360×360` ~ `512×512`） | `~0.65 MB` | 尽量合并雪碧图或精简裁边 |
| UI 贴图与分享卡模板（`UI-01~08`） | 8 项 | SVG 优先 + 少量 WebP | `~0.45 MB` | 仪表盘/波纹尽量用 Canvas/SVG 矢量绘制 |
| 拟音与环境音效（`SFX-01~20`） | 20 条 | OGG / MP3（96 kbps 单声道） | `~1.80 MB` | 呼噜/空调底噪做无缝短循环 |
| 角色配音与方言彩蛋（`VO-01~28`） | 28 条 | MP3（64–96 kbps 单声道） | `~1.75 MB` | 方言包可按需异步懒加载 |
| 代码与逻辑（JS/CSS/`index.html`） | — | ES Modules + 压缩 | `~0.80 MB` | 入口 `index.html` 严格 `≤ 1 MB` |
| **合计** | — | — | **`~8.50 MB`** | 初版目标，实际额度按账号核对 |

---

## 2. 完整美术资产清单（第 1 夜全量）

### 2.1 场景背景清单（`750×1334` 竖屏 9:16，WebP）

| 编号 | 资产名 | 用途（对应幕） | 图层 / 构图要求 | 目标体积 |
| :---: | :--- | :--- | :--- | :---: |
| `BG-01` | 303 宿舍熄灯全景 | 封面 / 第 0 幕开场 | 典型中式四人间上床下桌、蓝黑夜色、门顶小窗透微光、贴“303”门牌 | `≤ 180 KB` |
| `BG-02` | 上铺被窝第一视角 | 第 0 幕校准 / 第 5 幕屏息 | 前景被角遮挡、手机微光照亮蚊帐内侧、远处能看到门窗光缝 | `≤ 150 KB` |
| `BG-03` | 铁架床梯俯视视角 | 第 1 幕下床 | 俯视 3 级生锈金属梯、下方隐约见 3 号床与插排微弱红点 | `≤ 160 KB` |
| `BG-04` | 深夜书桌特写视角 | 第 2–4 幕核心主场景 | 深色桌面留出中央放置泡面/饮水机/火腿肠的净空区，后景窗帘微透月光 | `≤ 170 KB` |
| `BG-05` | 阳台门与窗外夜景 | 橘猫假吓 / 渣土车与闪电层 | 玻璃窗留透明/半透层，方便叠加橘猫、车灯扫光、闪电白闪动画 | `≤ 160 KB` |

### 2.2 角色立绘与突脸清单（透明底 PNG 转 WebP）

| 编号 | 角色与状态 | 规格 | 动作/表情关键特征 | 目标体积 |
| :---: | :--- | :---: | :--- | :---: |
| `CHAR-01` | 林学霸 · 深睡态 | `512×512` | 戴黑色降噪耳机，眼镜放枕边，眉头微皱 | `≤ 100 KB` |
| `CHAR-02` | 林学霸 · 浅眠预警 | `512×512` | 半睁眼，一只手抬向耳机边缘，鼻翼微动 | `≤ 110 KB` |
| `CHAR-03` | 林学霸 · 惊醒突脸 | `750×1050` | 眼镜片反刺眼冷白寒光，贴脸凑近压迫感拉满 | `≤ 220 KB` |
| `CHAR-04` | 张雷公 · 深睡态 | `512×512` | 张嘴酣睡，被子踢半边，腮帮鼓起 | `≤ 100 KB` |
| `CHAR-05` | 张雷公 · 呼噜断档预警 | `512×512` | 突然闭嘴抿唇，眉头拧成疙瘩，翻身面向画面 | `≤ 110 KB` |
| `CHAR-06` | 张雷公 · 掀被突脸 | `750×1050` | 猛掀蚊帐翻白眼大张嘴质问，头发炸毛搞笑微恐 | `≤ 230 KB` |
| `CHAR-07` | 王老六 · 深睡态 | `512×512` | 趴睡戴眼罩，怀里搂着电竞键盘/抱枕 | `≤ 100 KB` |
| `CHAR-08` | 王老六 · 浅眠预警 | `512×512` | 扯下半边眼罩，露出半只红血丝眼睛瞪向床下 | `≤ 110 KB` |
| `CHAR-09` | 王老六 · 暴怒突脸 | `750×1050` | 满眼红血丝咬牙切齿贴脸，手里拎着拖鞋 | `≤ 220 KB` |
| `CHAR-10` | 王老六 · 共犯真香态 | `512×512` | 咬着火腿肠比“OK/嘘”手势，贼兮兮挤眉弄眼 | `≤ 120 KB` |
| `CHAR-11` | 宿管李大爷 · 手电突脸 | `750×1100` | 老大爷棉服制服，手电筒从下巴往上强打光，拿一串大钥匙 | `≤ 250 KB` |
| `CHAR-12` | 橘猫“学长” · 扒窗炸毛 | `640×640` | 肥嘟嘟橘猫双爪死贴玻璃、飞机耳哈气瞪圆眼 | `≤ 160 KB` |
| `CHAR-13` | 主角第一人称手部套件 | `512×512` | 含捏料包手、端筷子挑面手、拿火腿肠手（可拆分叠加） | `≤ 120 KB` |

### 2.3 泡面与关键道具清单（透明底 WebP）

| 编号 | 道具名 | 尺寸 | 说明 |
| :---: | :--- | :---: | :--- |
| `PROP-01` | 红烧牛肉面 · 未拆封 | `420×420` | 经典红黄配包装（规避真实商标，写“深夜红烧牛肉面”） |
| `PROP-02` | 红烧牛肉面 · 撕盖待泡 | `420×420` | 掀开一半纸盖，干面饼可见 |
| `PROP-03` | 红烧牛肉面 · 98°C 滚烫态 | `480×480` | 汤色红亮沸腾、强烈半透蒸汽（配合代码动画漂浮） |
| `PROP-04` | 红烧牛肉面 · 55°C 适口态 | `480×480` | 热气柔和、色泽诱人、金光微闪烁 |
| `PROP-05` | 红烧牛肉面 · 吹翻惨案 | `512×512` | 整桶翻倒，面条与汤汁飞溅，配“台风过境”喜剧感 |
| `PROP-06` | 红烧牛肉面 · 压扁空桶 | `360×360` | 揉扁踩平状态，用于第 5 幕塞进垃圾袋 |
| `PROP-07` | 调料粉包 & 酱包 | `360×360` | 含完整态与虚线撕开两半态 |
| `PROP-08` | 救命红皮火腿肠 | `300×300` | 第 4 幕贿赂王老六专用道具，带微微高光轮廓 |
| `PROP-09` | 宿舍老式饮水机 | `420×600` | 含红/蓝双出水键，配透明桶反光 |
| `PROP-10` | 宿管冷白手电光束 | `750×400` | 半透明锥形光柱，配合 CSS 旋转扫过门窗与床铺 |

### 2.4 UI 与结果卡资产清单

| 编号 | 资产名 | 形式 | 说明 |
| :---: | :--- | :---: | :--- |
| `UI-01` | 实时分贝心电图仪表 | SVG / Canvas | 随 `delta_dB` 动态跳动，红线闪烁 |
| `UI-02` | 吹气绿/黄/红弧形控温表 | SVG / Canvas | 指针阻尼平滑跟手，进入绿区发光 |
| `UI-03` | 张雷公呼噜声波掩体条 | SVG / Canvas | 金色“可操作窗”滑块与呼吸脉动 |
| `UI-04` | 泡面温度计 & 香味条 | SVG / Canvas | 从沸腾红渐变至适口绿，香味飘向右上林学霸头像 |
| `UI-05` | 静音手势模式吹气滑轨 | CSS / SVG | 仅在静音模式出现，供大拇指拖控力度 |
| `UI-06` | 《303 宿舍违纪通报单》模板 | Canvas 合成 | 米黄旧纸纹理 + 红头框 + 哔哩哔哩大学宿管科印章 + 波形槽 + 二维码位 |
| `UI-07` | 《303 暗影食神荣誉证书》模板 | Canvas 合成 | 暗金边框 + 奖状纹理 + 星级徽章槽 + 真声/静音印章 + 二维码位 |
| `UI-08` | 宣发横版/竖版封面图 | WebP | 分别用于 16:9 横屏主视频与 9:16 竖屏高能切片 |

---

## 3. 可直接复制使用的 AI 出图 Prompt（17 条核心资产）

### 3.1 全局风格锁（Style Lock）与负面词（Negative Prompt）

> **使用说明**：生成所有游戏内图片时，请固定拼接以下前缀与负面词，确保 303 宿舍整套资产画风高度一致。

* **全局前缀（Style Lock）**：
  ```text
  dark midnight Chinese university dormitory aesthetic, bold hand-drawn 2D anime-comic illustration, crisp ink linework, moody chiaroscuro cel-shading, deep indigo shadows (#0D1321), faint teal corridor moonlight (#3A6B6E), warm amber phone flashlight glow (#F6C453), high emotional contrast, stylized comedic horror vibe, clean composition, no UI text, no watermarks
  ```
* **全局负面词（Negative Prompt）**：
  ```text
  3D render, CGI, plastic skin, photorealistic, blurry, muddy colors, gore, blood, excessive noise, cluttered text, illegible Chinese characters, logo, watermark, extra fingers, deformed anatomy, low contrast, washed out
  ```

### 3.2 场景与道具 Prompt（中英对照）

1. **`BG-01` 303 宿舍熄灯全景（9:16 竖屏）**
   > 展示典型中式四人上床下桌，门上小窗透出走廊微弱青光，整体压抑又充满生活细节。
   ```text
   [Style Lock], vertical 9:16 wide interior view of a typical Chinese college 4-bed loft dormitory room at 2:00 AM, bunk beds above study desks, mosquito nets hanging loosely, laundry and instant noodle boxes on desks, dim teal light leaking through a small rectangular door transom window, faint metallic door plaque reading "303" subtly lit, eerie yet cozy late-night student vibe, uncluttered foreground
   ```

2. **`BG-02` 上铺被窝第一视角（9:16 竖屏）**
   > 玩家窝在被窝里只露眼睛和手机微光，用来做校准与结尾躲手电。
   ```text
   [Style Lock], vertical 9:16 first-person POV peering out from under a messy dark blanket on an upper loft bunk bed at midnight, soft pale edge of a mosquito net framing the sides, distant closed dorm door with a thin glowing crack underneath, faint amber screen reflection lighting the fingers in bottom corner, tense breathless atmosphere
   ```

3. **`BG-03` 铁架床梯俯视视角（9:16 竖屏）**
   > 强调生锈金属梯子的摇摇欲坠感，下方隐约有 3 号床红灯。
   ```text
   [Style Lock], vertical 9:16 dramatic top-down POV looking down a narrow rusty metal bunk-bed ladder at 2:00 AM, worn non-slip rungs lit faintly by a tiny amber phone beam, far below is a dark tiled dorm floor and a glowing tiny red power-strip indicator under the lower desk, subtle vertigo depth
   ```

4. **`BG-04` 深夜书桌特写（9:16 竖屏）**
   > 画面中央留干净桌板，方便程序叠加泡面与手部动作。
   ```text
   [Style Lock], vertical 9:16 slightly top-down angle of a cluttered Chinese college wooden study desk at 2:00 AM, empty dark center space reserved for props, dim keyboard, stacked exam textbooks ("Math"), and an old white-blue water dispenser slightly in the upper-left corner, warm cone of phone flashlight centered on the table, dark bedroom backdrop
   ```

5. **`BG-05` 阳台门与窗外夜景（9:16 竖屏）**
   > 用于橘猫贴窗、渣土车灯光扫过和远方雷电演出。
   ```text
   [Style Lock], vertical 9:16 view facing a Chinese college dorm balcony sliding glass door and window at 2:00 AM, half-drawn dark curtains, distant dark campus trees and faint apartment silhouettes under a stormy indigo sky, clean reflective glass pane in center for overlay effects
   ```

6. **`PROP-03` 98°C 滚烫红烧牛肉面（透明底，1:1）**
   > 一看就烫嘴冒热气的红烧牛肉面桶，强烈食欲与危险感并存。
   ```text
   [Style Lock], isolated game prop on solid flat dark chroma background, overhead-angled steaming red-and-gold instant noodle paper cup (no real brand text), lid peeled half back, glistening rich spicy braised beef broth with wavy noodles, green scallions, and tiny beef chunks, thick swirling translucent white steam rising dramatically, dramatic warm amber rim light, appetizing yet scorching hot
   ```

7. **`PROP-05` 吹翻惨案泡面桶（透明底，1:1）**
   > 用于红区八级台风即死演出。
   ```text
   [Style Lock], isolated game prop on solid flat dark chroma background, comical chaotic overturned instant noodle cup mid-splash, hot amber broth and flying wavy noodles exploding sideways as if hit by a gust of wind, scallions and plastic fork tumbling mid-air, expressive manga motion speed lines, funny disaster energy
   ```

### 3.3 角色三态与突脸 Jump Scare Prompt（透明底优先）

8. **`CHAR-01` 林学霸 · 深睡态（1:1）**
   ```text
   [Style Lock], chibi-proportioned anime-comic bust portrait on solid flat dark background, young Chinese male grad-student cramming type sleeping deeply on pillow, wearing bulky matte-black noise-canceling headphones, thin glasses resting aside, slightly furrowed brow, peaceful cool moonlight rim
   ```

9. **`CHAR-03` 林学霸 · 惊醒突脸 Jump Scare（9:16）**
   ```text
   [Style Lock], extreme close-up comedic horror jumpscare portrait facing directly into camera, young Chinese male college nerd wearing wire-rimmed glasses reflecting blinding cold white glare completely hiding his eyes, sharp dramatic shadows under nose, intense angry disappointed frown, looming upward angle, manga speed lines, exaggerated dark aura
   ```

10. **`CHAR-06` 张雷公 · 掀被突脸 Jump Scare（9:16）**
    ```text
    [Style Lock], extreme close-up comedic horror jumpscare portrait facing directly into camera, burly goofy Chinese male college roommate throwing open a mosquito net violently, messy bedhead hair, wide bloodshot shocked eyes, mouth wide open mid-shout, dramatic low flashlight lighting from below, comic impact lines, hilarious yet startling
    ```

11. **`CHAR-09` 王老六 · 暴怒突脸 Jump Scare（9:16）**
    ```text
    [Style Lock], extreme close-up comedic horror jumpscare portrait facing directly into camera, sleep-deprived Chinese male gamer roommate with dark eyebags and wild red-veined eyes, furious clenched-teeth grin, raising a classic dorm rubber slipper menacingly, harsh crimson-tinted shadow accent, bold manga ink strokes
    ```

12. **`CHAR-10` 王老六 · 火腿肠共犯真香态（1:1）**
    ```text
    [Style Lock], upper-body anime-comic portrait on solid flat dark background, same sleep-deprived Chinese male gamer roommate now grinning mischievously, chomping happily on a classic red-wrapped sausage snack, pressing one index finger to lips in a playful "shhh" secret pact gesture, warm sneaky golden glow
    ```

13. **`CHAR-11` 宿管李大爷 · 手电下巴打光突脸（9:16）**
    ```text
    [Style Lock], extreme close-up comedic horror jumpscare portrait facing directly into camera, stern older Chinese male dorm warden in dark navy security jacket holding a bright metal flashlight shining starkly upward under his own chin casting huge creepy shadows, holding up a jangling ring of iron dorm keys, intense eyebrow glare, iconic campus meme atmosphere
    ```

14. **`CHAR-12` 橘猫“学长” · 扒窗炸毛（1:1）**
    ```text
    [Style Lock], hilarious startling comic illustration on solid flat dark background, chubby fluffy orange tabby stray cat slapping both front paws flat against a window pane, squished pink nose, pinned-back airplane ears, wide dilated glowing yellow eyes staring intensely inward, fur puffed out in comical shock, crisp dark ink outlines
    ```

15. **`PROP-08` 红皮救命火腿肠道具（1:1）**
    ```text
    [Style Lock], isolated game prop on solid flat dark chroma background, iconic shiny glossy red-wrapped Chinese meat sausage snack with crimped metallic ends, subtle heroic golden sparkle halo around it suggesting a lifesaving bribe item, clean bold comic outlines
    ```

### 3.4 宣发高点击视频封面 Prompt（横竖双版）

16. **`UI-08A` 横屏主视频封面（16:9，导流效率 8.6x）**
    > 构图预留左侧放超大粗体标题（“吹太猛 = 全寝暴毙！”）与右下角留白。
    ```text
    [Style Lock], horizontal 16:9 high-CTR Bilibili thumbnail composition, right side shows a panicked Chinese college student crouching in dark dorm 303 holding a scorching steaming instant noodle cup near mouth blowing gently with trembling cheeks, green-to-red soundwave arc meter glowing vividly beside the cup; looming behind him in cold white flashlight shadow is the terrifying wide-eyed dorm warden and two angry roommates peeking from bunk curtains, extreme expressive comic contrast, dramatic rim light, left third kept darker and cleaner for bold title text overlay
    ```

17. **`UI-08B` 竖屏切片封面（9:16，拉新效率 5.5x）**
    > 专为手机信息流优化，一眼看懂“吹泡面不能吵醒室友”。
    ```text
    [Style Lock], vertical 9:16 punchy short-video cover, top half features three looming silhouette roommates peeking menacingly from upper bunk curtains with glowing red alert eyes, bottom half spotlights a bright steaming cup of red braised beef instant noodles with a dramatic blowing breath wave and vivid green-yellow-red sound decibel gauge hovering above it, crisp comic impact tension, high contrast eye-catching palette
    ```

---

## 4. 完整音频、拟音清单与 AI 配音 Prompt

> **防串麦工程建议**：所有游戏音效默认混音目标控制在 **`-16 LUFS`（BGM/底噪 `-24 LUFS`）**，避免外放响度过高触发手机自身麦克风误报；突脸 Jump Scare 音效瞬时峰值不超过 **`-6 dBFS`**（保护耳机党听力且节目效果足够震撼）。

### 4.1 环境底噪与 Foley 拟音表（20 条 · AudioCraft / ElevenLabs SFX Prompt）

| 编号 | 音效名称 | 循环/单次 | 目标时长 | 推荐 AI 音效生成 Prompt（英文直拷） |
| :---: | :--- | :---: | :---: | :--- |
| `SFX-01` | 303 深夜空调微嗡底噪 | 循环 | `10 s` | `subtle quiet dorm room air conditioner low hum at night, distant faint city ambiance, calm tense silence, clean seamless loop` |
| `SFX-02` | 张雷公规律震天呼噜 | 循环 | `4.5 s` | `deep comedic exaggerated male snoring rhythm, one heavy inhale and rumbling exhale lasting 1.3 seconds followed by quiet pause, realistic close mic` |
| `SFX-03` | 主角饥饿肚子咕咕叫 | 单次 | `1.8 s` | `funny loud stomach growling gurgle sound, hollow hungry rumble, close microphone, dry comic timing` |
| `SFX-04` | 生锈铁架床梯吱呀 | 单次 | `0.9 s` | `creaky rusty metal bunk bed ladder rung squeak and dull thud, quiet dark room acoustics` |
| `SFX-05` | 护栏滑降摩擦 + 摔地 | 单次 | `1.5 s` | `rapid fabric sliding down painted metal rail followed by a comical heavy thud on tiled floor` |
| `SFX-06` | 调料塑料袋慢撕声 | 单次 | `2.0 s` | `very slow careful crinkling and tearing of small plastic seasoning packet, subtle high-frequency foley` |
| `SFX-07` | 调料塑料袋暴雷狠撕 | 单次 | `0.6 s` | `sharp sudden loud ripping crunch of foil plastic packet in dead silent room, startling crisp snap` |
| `SFX-08` | 老式饮水机接热水声 | 循环 | `4.0 s` | `hot water pouring steadily from plastic water dispenser spout into paper noodle cup, pitch rises subtly as cup fills` |
| `SFX-09` | 沸腾泡面细微咕嘟声 | 循环 | `5.0 s` | `hot broth gentle sizzling and tiny boiling bubbles in paper cup, soft steam hiss` |
| `SFX-10` | 吹翻泡面惨案溅水声 | 单次 | `1.4 s` | `comical gust of wind knocking over paper cup, loud wet liquid splash and noodles splattering across wooden desk` |
| `SFX-11` | 烫嘴疯狂嘶哈吸气声 | 单次 | `1.3 s` | `comic startled sharp inhale through teeth burning tongue on hot soup, frantic panting gasp` |
| `SFX-12` | 窗外深夜渣土车轰鸣 | 单次 | `4.0 s` | `heavy diesel dump truck rumbling past outside apartment window at midnight, low-frequency Doppler pass-by, muffled glass` |
| `SFX-13` | 远方夏夜炸裂闷雷 | 单次 | `3.0 s` | `distant summer night thunderclap crackling and rolling deep bass rumble across city dorm window` |
| `SFX-14` | 橘猫贴窗炸毛哈气 | 单次 | `1.0 s` | `sudden startled stray cat paws slapping window glass followed by sharp comic hiss meow, startling close impact` |
| `SFX-15` | 慢速轻柔吃面声 | 单次 | `1.2 s` | `very quiet cautious chewing and tiny soft noodle slurp trying desperately to stay silent` |
| `SFX-16` | 失控暴躁大口吸溜声 | 单次 | `0.9 s` | `loud obnoxious comic ramen slurp echoing ridiculously in silent midnight room` |
| `SFX-17` | 压扁纸面桶脆响 | 单次 | `1.5 s` | `hollow paper instant noodle cup being crushed and crumpled flat into plastic trash bag` |
| `SFX-18` | 宿管大爷钥匙串走近 | 单次 | `5.0 s` | `jingling heavy bunch of metal keys swinging rhythmically with firm leather shoes walking down echoey tiled dorm hallway, stereo approach` |
| `SFX-19` | 走廊声控灯“啪”点亮 | 单次 | `0.5 s` | `loud hallway electrical fluorescent light relay snap click turning on abruptly, ominous hum` |
| `SFX-20` | Jump Scare 震撼低音冲击 | 单次 | `1.2 s` | `punchy comedic-horror jumpscare stinger, brass bass slam plus sharp high violin screech, crisp tight decay` |

### 4.2 角色配音全量台词表（28 句 · 含三连解锁方言宿管包）

> 推荐工具：ElevenLabs / Fish Audio / 豆包 TTS / MiniMax Speech。括号内标注情绪、语速与停顿指示，可直接作为语音模型 Instruct 提示词。

#### 林学霸（1 号床 · 冷峻推眼镜考研卷王 · 音色：清冷年轻男声，偏干脆利落）
| 编号 | 触发时机 | 配音台词 | 情绪 / 语音 Prompt |
| :---: | :--- | :--- | :--- |
| `VO-01` | 浅眠预警 | “啧……谁在那儿拆塑料袋呢……” | `half-asleep annoyed mumbling, nasal cold young male, low volume` |
| `VO-02` | 香味报警 | “嘶……这股红烧牛肉味哪儿飘来的？” | `sniffing faintly, suspicious tired college nerd, slow whisper` |
| `VO-03` | 死因 `DEAD-03` 突脸 | “**都两点了还在吃，肖四背完了吗？！**” | `sharp sudden stern cold voice, shocking intensity, crisp enunciation` |
| `VO-04` | 死因 `DEAD-02` 突脸 | “**吃个面叫得像在考场交白卷，滚去阳台！**” | `exasperated icy yelling, comedic sharpness` |

#### 张雷公（2 号床 · 憨厚粗犷低音炮 · 音色：浑厚偏沙哑青年男声）
| 编号 | 触发时机 | 配音台词 | 情绪 / 语音 Prompt |
| :---: | :--- | :--- | :--- |
| `VO-05` | 呼噜断档预警 | “嗯？……咋突然这么安静了……” | `groggy confused deep voice, waking up mid-snore, slurred` |
| `VO-06` | 被低哼哄睡成功 | “哦……空调还开着呐……呼……” | `relieved sleepy mumble slipping straight back into snooze` |
| `VO-07` | 死因 `DEAD-01` 突脸 | “**卧槽！谁在屋里开电风扇吹我泡面汤？！**” | `explosive shocked comedic shout, booming deep voice` |
| `VO-08` | 死因 `DEAD-05` 突脸 | “**谁？！刚谁喊我名字了？！**” | `startled wide-awake booming yell, dramatic jump-scare` |
| `VO-09` | 憋笑地狱梦话 1 | “教授别挂我……我给您磕一个……真的……” | `absurd hilarious sleep-talking whimper, pleading tone` |
| `VO-10` | 憋笑地狱梦话 2 | “老板……大腰子加辣……不要葱……嘿嘿……” | `goofy drooling happy dream mumble` |

#### 王老六（3 号床 · 熬夜电竞暴躁哥 · 音色：偏尖锐语速快熬夜男声）
| 编号 | 触发时机 | 配音台词 | 情绪 / 语音 Prompt |
| :---: | :--- | :--- | :--- |
| `VO-11` | 踩铁梯预警 | “唔……别摇了……老子头晕……” | `grumpy exhausted half-awake groan` |
| `VO-12` | 死因 `DEAD-04` 突脸 | “**你是不是把老子插排踢松了？！我刚五杀！**” | `manic gamer rage yell, fast panicked anger` |
| `VO-13` | 接受火腿肠共犯 | “嗯？还挺懂事……你吃吧，我替你盯门。” | `surprised flip to sneaky conspiratorial grin, whispered chuckle` |
| `VO-14` | 憋笑地狱梦话 | “打野！打野你住河道了是不是？！闪现呢？！” | `fast absurd sleep-talking gamer rage` |

#### 宿管李大爷（普通话基础版 · 音色：沧桑中气十足大爷声）
| 编号 | 触发时机 | 配音台词 | 情绪 / 语音 Prompt |
| :---: | :--- | :--- | :--- |
| `VO-15` | 走廊巡楼远景 | “都几点了还不睡，查寝啦——” | `echoing distant stern old Chinese male warden call` |
| `VO-16` | 手电扫窗离去 | “嗯，303 这帮小子今晚倒还算老实。” | `satisfied muttered old man voice fading away` |
| `VO-17` | 死因 `DEAD-06` 突脸 | “**303 几床的？声控灯都亮三回了！写检讨！**” | `booming furious old warden jumpscare shout, absolute authority` |
| `VO-18` | 通关结算彩蛋 | “哼，算你今晚没被我逮着……” | `low suspicious grunt, comic ending` |

#### 主角内心 OS & 生理反应（音色：接地气胆小大学生男声）
| 编号 | 触发时机 | 配音台词 | 情绪 / 语音 Prompt |
| :---: | :--- | :--- | :--- |
| `VO-19` | 强吃滚烫泡面 | “**嘶哈——卧槽好烫！烫死我了！**” | `sudden panicked comedic pain yell inhaling sharply` |
| `VO-20` | 吹气降温成功 | “呼……终于能下口了……” | `tiny relieved triumphant whisper` |

#### 三连解锁彩蛋：方言版暴躁宿管语音包（8 句，替换 `VO-15/17` 极大提升分享率）
| 编号 | 方言版本 | 巡楼 / 突脸台词 |
| :---: | :---: | :--- |
| `VO-21` | **东北话** | 巡楼：“这三更半夜哒，哪个屋还叮当响呢？” |
| `VO-22` | **东北话** | 突脸：“**干哈呢303！半夜造大席呢？！把门给我整开！**” |
| `VO-23` | **东北话** | 离去：“行吧，这屋睡觉挺消停，看隔壁 304 去。” |
| `VO-24` | **四川话** | 巡楼：“瓜娃子些还莫睡，灯咋又闪老嘛？” |
| `VO-25` | **四川话** | 突脸：“**303 哪个在偷吃泡面？香得老子楼梯口都流口水咯，交出来！**” |
| `VO-26` | **四川话** | 离去：“莫得事就好，明天记得早起哈。” |
| `VO-27` | **广东话** | 巡楼：“凌晨两点仲唔瞓，你哋班友仔想点啊？” |
| `VO-28` | **广东话** | 突脸：“**303 咩料啊！食公仔面唔叫我？听朝写检讨啦你！**” |

---

## 5. AI 生产与审核落地提示

1. **避免真实商标与侵权风险**：泡面桶、火腿肠、饮水机图片严禁出现真实品牌 Logo（建议 AI 出图后在 PS/Figma 里加自创梗字：“夜宵 303”“最后一根肠”“303 夜巡社”）。
2. **先出角色一致性基准图**：每个角色先生成 `突脸图` 并锁定 seed/参考图，再通过图生图生成 `深睡` 与 `浅眠` 状态，保证脸型、眼镜、发型一致。
3. **音频体积与响度归一化**：全部导出前使用 `ffmpeg` 统一标准化响度（如 `loudnorm=I=-16:TP=-6:LRA=11`）并压缩为 `96 kbps` 单声道 MP3/OGG，防止部分突脸音频炸耳或体积超标。
