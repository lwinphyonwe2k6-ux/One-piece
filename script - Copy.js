const crewData = {
    'Luffy': { hp: '95%', atk: '98%', bounty: '3,000,000,000', desc: 'The Captain. Future King of the Pirates!', img: 'luffy.jpg' },
    'Zoro': { hp: '92%', atk: '99%', bounty: '1,111,000,000', desc: 'The Master Swordsman.', img: 'zoro.jpg' },
    'Nami': { hp: '70%', atk: '75%', bounty: '366,000,000', desc: 'The Expert Navigator.', img: 'nami.jpg' },
    'Usopp': { hp: '75%', atk: '70%', bounty: '500,000,000', desc: 'The Brave Sniper.', img: 'usopp.jpg' },
    'Sanji': { hp: '88%', atk: '94%', bounty: '1,032,000,000', desc: 'The Black Leg Cook.', img: 'sanji.jpg' },
    'Chopper': { hp: '80%', atk: '82%', bounty: '1,000', desc: 'The Skilled Doctor.', img: 'chopper.jpg' },
    'Robin': { hp: '82%', atk: '85%', bounty: '930,000,000', desc: 'The Wise Archaeologist.', img: 'robin.jpg' },
    'Franky': { hp: '90%', atk: '88%', bounty: '394,000,000', desc: 'The Cyborg Shipwright.', img: 'franky.jpg' },
    'Brook': { hp: '78%', atk: '84%', bounty: '383,000,000', desc: 'The Soul King Musician.', img: 'brook.jpg' },
    'Jinbe': { hp: '94%', atk: '90%', bounty: '1,100,000,000', desc: 'The Knight of the Sea.', img: 'jinbe.jpg' }
};

function selectHero(heroName) {
    const data = crewData[heroName];
    
    // Getting elements by ID
    const img = document.getElementById('main-img');
    const nameTxt = document.getElementById('char-name');
    const descTxt = document.getElementById('char-desc');
    const hp = document.getElementById('hp-bar');
    const atk = document.getElementById('atk-bar');
    const bounty = document.getElementById('bounty-val');

    // Start fade out animation
    img.style.opacity = "0";

    setTimeout(() => {
        // Change the source and text
        img.src = data.img;
        nameTxt.innerText = heroName.toUpperCase();
        descTxt.innerText = data.desc;
        bounty.innerText = data.bounty;
        
        // Reset bars for animation effect
        hp.style.width = "0%";
        atk.style.width = "0%";

        // Fade in and grow bars
        setTimeout(() => {
            img.style.opacity = "1";
            hp.style.width = data.hp;
            atk.style.width = data.atk;
        }, 50);
    }, 200);
}