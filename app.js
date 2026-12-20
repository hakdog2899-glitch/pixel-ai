const tabs=[...document.querySelectorAll(".tab")];
const panels=["create","characters","library"];
tabs.forEach(btn=>btn.addEventListener("click",()=>{
  tabs.forEach(t=>t.classList.toggle("active",t===btn));
  panels.forEach(id=>document.getElementById(id).classList.toggle("hidden",id!==btn.dataset.tab));
}));
document.querySelectorAll(".mode").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".mode").forEach(x=>x.classList.toggle("active",x===btn));
  document.getElementById("imageUpload").classList.toggle("hidden",btn.dataset.mode!=="image");
}));
const picker=document.getElementById("referenceImage");
picker.addEventListener("change",()=>{
  const file=picker.files[0]; if(!file)return;
  const preview=document.getElementById("imagePreview");
  preview.src=URL.createObjectURL(file); preview.classList.remove("hidden");
});
// This is a front-end demonstration only. Trial counting must move to a secure server
// before public launch; browser storage can be reset and must not control paid access.
let trialCount=Number(localStorage.getItem("pixelAiTrialCount")||0);
function updateTrial(){document.getElementById("trialBadge").textContent=Math.max(0,2-trialCount)+" free trials";}
updateTrial();
document.getElementById("generate").addEventListener("click",()=>{
  const prompt=document.getElementById("prompt").value.trim();
  const msg=document.getElementById("message");
  if(!prompt){msg.textContent="Maglagay muna ng description ng scene.";return;}
  if(trialCount>=2){msg.textContent="Naubos na ang demo trial. Kailangan ng secure account at billing setup para sa paid access.";return;}
  trialCount++;localStorage.setItem("pixelAiTrialCount",String(trialCount));updateTrial();
  msg.textContent="Na-save ang demo request. Hindi pa ito nagge-generate ng video dahil hindi pa nakakabit ang AI engine.";
});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
