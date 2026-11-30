"use strict";
(() => {
  const open=document.getElementById("open-systems");
  const panel=document.getElementById("systems-panel");
  const content=document.getElementById("systems-content");
  const close=document.getElementById("close-systems");
  if(!open||!panel||!content||!close)return;
  const pages=[
    ["world","世界・マップ","World Sercherは友達と遊ぶオンライン・ファンタジーRPG。舞台は広大な世界。中央大陸と島・小大陸を用意し、ストーリー進行に合わせて探索地域を広げる。最初の町は中央大陸南部のリーフェル。見下ろし型の2Dマップで8方向に移動し、歩行と走行を切り替える。"],
    ["town","リーフェル","川に囲まれた草原の町。中央広場を中心に、川・橋・道・建物・自然物を配置する。建物は施設ごとに見た目を分け、入室できるようにする。右上のミニマップで周囲を確認できる。"],
    ["people","種族・NPC","開始時の種族は人間。別種族への変更はストーリー進行で解放する。種族ごとに特徴を持たせるが、全体の強さは極端に偏らないよう調整する。NPCは町で生活し、会話や贈り物で好感度が変化する。主要NPC6人に各8〜12イベント程度の任意ストーリーを用意する。"],
    ["jobs","職業・成長","同時に就ける職業は1つ、変更は1日1回。職業レベルは職業ごとに保存する。全12職業：戦士・魔法使い・弓使い・採掘師・木こり・採集師・鍛冶師・調理師・服飾職人・農家・釣り師・商人。職業スキルと共通スキルを分ける。プレイヤーレベルの初期上限は100。"],
    ["adventure","冒険・生活","戦闘・探索に加え、採集・採掘・伐採・釣り・農業・料理・クラフト・家づくりを楽しめるようにする。自宅には家具や装飾品を置ける。ペットや陸上の乗り物も収集要素として用意する。"],
    ["battle","戦闘・競争","冒険中の戦闘、ボス、ダンジョンを用意する。友達との競争としてPvPやミニゲーム、全体・期間別ランキングを計画する。ランキングには報酬アイテムを用意する。"],
    ["economy","通貨・取引","通貨はGOLDの1種類。市場・プレイヤー個人商店・オークションを用意し、素材や制作物を売買できるようにする。"],
    ["social","オンライン・交流","友達と同じ世界で遊ぶことを重視する。フレンド、チャット、オンライン同期を用意する。協力や競争の遊び方を今後追加できる構成にする。"],
    ["art","グラフィックの重要ルール","主人公は提供された8方向の歩行GIF8個・走行GIF8個をそのまま使用する。元ファイルの描き直し・色変更・変形・切り抜き・フレーム変更・再生成は禁止。周囲のマップやキャラクターを主人公に合わせる。"]
  ];
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function render(){
    const nav=pages.map(p=>'<button type="button" class="ws-tab" data-page="'+p[0]+'">'+esc(p[1])+'</button>').join("");
    const details=pages.map(p=>'<article class="ws-detail" data-detail="'+p[0]+'"><h3>'+esc(p[1])+'</h3><p>'+esc(p[2])+'</p></article>').join("");
    content.innerHTML='<nav class="ws-tabs">'+nav+'</nav><div class="ws-details">'+details+'</div>';
    content.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{
      content.querySelectorAll("[data-page]").forEach(x=>x.classList.toggle("active",x===b));
      content.querySelectorAll("[data-detail]").forEach(x=>x.classList.toggle("active",x.dataset.detail===b.dataset.page));
    }));
    content.querySelector("[data-page]")?.click();
  }
  open.addEventListener("click",()=>{panel.classList.remove("hidden");render();});
  close.addEventListener("click",()=>panel.classList.add("hidden"));
})();
