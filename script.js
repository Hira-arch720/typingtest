const words=[
    "abandon", "beacon", "candy", "dove", "eagle", "flame", "grape", "happy", "ice", "jungle",
    "kingdom", "lunar", "mango", "noble", "ocean", "petal", "quest", "river", "shadow", "train",
    "umbrella", "vivid", "whale", "basket", "yellow", "zebra", "angel", "brave", "crane", "dusk",
    "enigma", "frost", "glow", "honey", "index", "juice", "knight", "lunar", "magic", "night",
    "oasis", "pearl", "quill", "rose", "scent", "tiger", "unity", "vortex", "wind", "xray",
    "yogurt", "zoned", "atlas", "bliss", "cider", "dawn", "epoch", "flame", "gauge", "heaven",
    "irony", "jolly", "koala", "lamb", "mint", "neon", "opal", "plum", "quartz", "ruby",
    "sunset", "tango", "urban", "vogue", "wave", "xerox", "yearn", "zephyr", "aqua", "bold",
    "crisp", "dove", "edge", "forge", "grace", "hush", "ink", "jade", "kite", "leaf",
    "mist", "navy", "oak", "pale", "quilted", "rare", "stone", "tone", "urban", "vibes",
    "wisp", "yacht", "zeal", "arc", "blaze", "core", "dust", "echo", "flint", "gaze",
    "halo", "iron", "june", "kale", "lime", "moss", "nest", "ore", "peach", "quail",
    "ridge", "snow", "tide", "use", "vow", "window", "xmas", "yoga", "zoo", "amber",
    "breeze", "clover", "drift", "enjoy", "flame", "grin", "hatch", "icicle", "jazz", "knack",
    "latch", "mocha", "nail", "open", "pale", "quiz", "rust", "sail", "tide", "ugly",
    "vowed", "wool", "xenon", "yawned", "zone", "awe", "belt", "charm", "dome", "elixir",
    "fawn", "gala", "hop", "inc", "june", "knot", "lump", "moon", "noon", "opal",
    "pier", "quiver", "ride", "stare", "twin", "unit", "vase", "wax", "yolk", "zoom",
    "arrow", "brick", "cloud", "dune", "eagle", "frost", "grip", "haze", "ignite", "jacket",
    "lure", "mesh", "nest", "ogre", "puff", "quilt", "rave", "swoop", "track", "urge",
    "view", "windy", "yell", "zen", "bolt", "clip", "deep", "echo", "flare", "gaze",
    "heron", "iris", "jolt", "key", "lily", "mint", "nook", "olive", "plow", "quill",
    "rust", "sage", "tick", "uniform", "vibe", "whip", "yarn", "zoomed", "art", "blow",
    "core", "dove", "eagle", "foam", "gloom", "hand", "ice", "joke", "knee", "loaf",
    "melt", "note", "open", "pale", "quill", "roar", "slug", "tear", "urge", "blank",
    "wait", "yawn", "zinc"
];
const textContainer=document.getElementById('text-container');
const timerElement=document.getElementById('timer');
const tryAgainButton=document.getElementById('try-again');
const finalScoreElement=document.getElementById('final-score');
let totalTyped='';
let currentCharIndex=0;
let errors=0;
let longText=generationLongText();//so listen first it copies then shuffle then combine
let timeleft=60;
let timeInterval;
let typingStarted=false;

// Shuffle the words array
function shuffleArray(array){
    for(let i=array.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [array[i],array[j]]=[array[j],array[i]];// i get j value and j get i value
    }
    return array;
}
//Combine the shuffled words into the long string with spaces
function generationLongText(){
    const shuffledWords=shuffleArray([...words]);
    return shuffledWords.join(' ');
}
// Start  countdown timer
function startTimer(){
    if(!typingStarted){
        typingStarted=true;
        timeInterval=setInterval(()=>{
            timeleft--;
            timerElement.textContent=`Time Left:${timeleft}s`;
            if(timeleft<=0){
                clearInterval(timeInterval);
                endTest();
            }

        },1000);
    }
   
}
 // End the test and display the final score
    function endTest(){
        timerElement.textContent=`Time's up!`;
        finalScoreElement.textContent=`Final WPM:${calculateWPM()}`;
        textContainer.style.display='none';
        tryAgainButton.style.display='block';
        
    }
// Calculate words-per-minute with error ajustment
function calculateWPM(){
    const wordsTyped = totalTyped.trim().split(/\s+/).length;
    const baseWPM=Math.round((wordsTyped/60)*60);
    const adjustedWPM=Math.max(baseWPM-errors,0);
    return adjustedWPM;
}
//Handle typing over the displayed text and scrolling
document.addEventListener('keydown',(e)=>{
    startTimer();
    if(e.key==='Backspace'){
        if(totalTyped.length>0){
            currentCharIndex=Math.max(currentCharIndex-1,0);
            totalTyped=totalTyped.slice(0,-1);
        }
    } else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey){
        totalTyped+=e.key;
        currentCharIndex++;
    }
   
const textArray=longText.split('');
textContainer.innerText='';
errors=0;
for(let i=0;i<textArray.length;i++){
    const span=document.createElement('span');
    if(i<totalTyped.length){
        if(totalTyped[i]===textArray[i]){
            span.classList.add('correct');
        }
        else{
            span.classList.add('error');
            errors++;
        
        }
           
    }
    span.textContent=textArray[i];
    textContainer.appendChild(span);
}
// Scroll the containet only after 20 charcaters
if(totalTyped.length>=20){
    const scrollAmount=(totalTyped.length-20)*14;
    textContainer.scrollLeft=scrollAmount;
}

});
// REset the test 
function resetTest(){
    clearInterval(timeInterval);
    timeleft=60;
    timerElement.textContent=`Time Left:${timeleft}s`;
    finalScoreElement.textContent='';
    textContainer.style.display='block';
    tryAgainButton.style.display='none';
    totalTyped='';
    typingStarted=false;
    currentCharIndex=0;
    errors=0;
    textContainer.scrollLeft=0;
    longText=generationLongText();
    inhit();

}
//Intialize the test 
function inhit(){
    if(isMobile()){
        showMobileMessage();
        
    }
    textContainer.innerText=longText;
    timerElement.textContent=`Time Left:${timeleft}s`;}

// try again buuton listener
tryAgainButton.addEventListener('click',resetTest);
//detect if the device mobile
function isMobile(){
    return /Mobi|Android/i.test(navigator.userAgent)||window.innerWidth<800;
}
// show message for mobile user
function showMobileMessage(){
    textContainer.textContent='This Typing Test is Designed for desktop only';

}
//Startup
inhit();