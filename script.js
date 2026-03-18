const agents = [
  {name:"Jett", img:"images/jett.png"},

  {name:"Phoenix", img:"images/phoenix.png"},

  {name:"Reyna", img:"images/reyna.png"},

  {name:"Raze", img:"images/raze.png"},

  {name:"Yoru", img:"images/yoru.png"},

  {name:"Neon", img:"images/neon.png"},

  {name:"Iso", img:"images/iso.png"},

  {name:"Sova", img:"images/sova.png"},

  {name:"Breach", img:"images/breach.png"},

  {name:"Skye", img:"images/skye.png"},

  {name:"KAY/O", img:"images/kayo.png"},

  {name:"Fade", img:"images/fade.png"},

  {name:"Gekko", img:"images/gekko.png"},

  {name:"Brimstone", img:"images/brimstone.png"},

  {name:"Omen", img:"images/omen.png"},

  {name:"Viper", img:"images/viper.png"},

  {name:"Astra", img:"images/astra.png"},

  {name:"Harbor", img:"images/harbor.png"},

  {name:"Clove", img:"images/clove.png"},

  {name:"Sage", img:"images/sage.png"},

  {name:"Cypher", img:"images/cypher.png"},

  {name:"Killjoy", img:"images/killjoy.png"},

  {name:"Chamber", img:"images/chamber.png"},

  {name:"Deadlock", img:"images/deadlock.png"},
  
  {name:"Vyse", img:"images/vyse.png"},

  {name:"Veto", img:"images/veto.png"},

  {name:"Waylay", img:"images/waylay.png"},

  {name:"Tejo", img:"images/tejo.png"}
];

const grid = document.getElementById("grid");
const answerImg = document.getElementById("answerImg");

let answer = null;


agents.forEach(agent => {
  const card = document.createElement("div");
  card.classList.add("card");

  const img = document.createElement("img");
  img.src = agent.img;

  card.appendChild(img);

  card.onclick = () => {

    if (!answer) {
      answer = agent;
      answerImg.src = agent.img;
      answerImg.style.display = "block";
      alert("เลือก " + agent.name + " เป็นคำตอบแล้ว!");
      return;
    }


    card.classList.toggle("dead");
  };

  grid.appendChild(card);
});