# 303 声音系统 · v0.2.1

四首原创室内乐采用 [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE/tree/52ceb8232052f43e60090dbdccc6eff7d0252ac2) 的 45 条真人演奏单音。录音 Sam Gossner、Simon Dalzell，剪辑 Elan Hickler。原始单音许可见 VSCO-CC0.txt，路径与校验值见 VSCO-samples.json。CC0 声明仅适用于原始单音。

大厅《三〇三还没睡》88 BPM、第一夜《等一声呼噜》80 BPM、第二夜《门缝下的光》96 BPM、夜话《熄灯以后》72 BPM。三个环境循环及一个危险叠层均为 30 秒。其余 45 条为程序拟音与反馈。

第一次点击或按键激活音频。大厅「调音」和暂停菜单「声音设置」分别控制配乐、环境与心跳、动作与界面、风险与提示。音量按来源保存在 303-mix，独立于游戏进度。静音不影响麦克风输入，校准期间关闭输出。呼噜按模拟窗口变速，预警与查寝降低配乐。双路线仍沿用 v0.2.0 的触发区域。

目录版通过 HTTP 按需加载 src/audio。离线请使用构建后的 dist/303.html，音频已内嵌。npm test 后 npm run build。发布前核对音频数量、旧档和静音恢复。
