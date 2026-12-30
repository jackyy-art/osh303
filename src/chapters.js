// The same definitions drive selection, play, restart, album and settlement.
function createChapters(stories){
 return [
  {id:'noodles',label:'第一夜',title:'凌晨两点的红烧牛肉面',stories,
   create:()=>new Night(),image:'cool',summary:'借呼噜下床，赶在查寝前吃完泡面。',mic:true,
   result:g=>g.ally?'“你吃吧，我替你盯门。”':'面吃完了，没人发现你的夜宵。'},
  {id:'delivery',label:'第二夜',title:'走廊声控灯：外卖吊绳大作战',requires:'noodles',
   create:()=>new DeliveryNight(),image:'stairs',summary:'正门避灯，或在阳台打暗号、提吊篮。',
   help:'到窗前小桌接单。正门路线要控制声控灯，阳台路线要打三声暗号、提起吊篮。按空格执行主动作，E 选择副动作。取到外卖后原路返床，听到钥匙就关灯。全程无需开麦。',
   result:g=>g.route==='door'?'门轻轻合上。外卖袋上写着：请勿敲门。':'吊篮落回楼下，袋底还热着。',
   stories:[
    ['我','桌角的字条','去窗台左边找找。','纸上写着「别按门铃」。底下又补了一行：上次全楼都醒了。'],
    ['林学霸','光敏实验','从正门取回外卖。','林学霸翻了个身。第二天，他在门口贴了一张声控灯的测试记录。'],
    ['张雷公','楼下的回音','用吊篮取回外卖。','我打了三声暗号。楼下还没回，身后先响了三声呼噜。']
   ]}
 ]
}
if(typeof module!=='undefined')module.exports=createChapters
