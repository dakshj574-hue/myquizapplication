// Quiz app script - professional minimal version

const QUESTIONS = {
  general: [
    {q: "Which planet is known as the Red Planet?", opts:["Venus","Mars","Jupiter","Mercury"], a:"Mars"},
    {q: "What is the largest ocean on Earth?", opts:["Atlantic","Indian","Arctic","Pacific"], a:"Pacific"},
    {q: "Which element has the chemical symbol 'O'?", opts:["Gold","Oxygen","Silver","Iron"], a:"Oxygen"},
    {q: "Who wrote 'Romeo and Juliet'?", opts:["Charles Dickens","William Shakespeare","Mark Twain","Jane Austen"], a:"William Shakespeare"},
    {q: "What is the capital of Japan?", opts:["Seoul","Tokyo","Beijing","Bangkok"], a:"Tokyo"},
    {q: "Which device do you use to point and click on a computer?", opts:["Keyboard","Mouse","Monitor","Printer"], a:"Mouse"},
    {q: "A group of lions is called a...", opts:["Pack","Pride","Herd","Flock"], a:"Pride"},
    {q: "What currency is used in the United Kingdom?", opts:["Euro","Pound Sterling","Dollar","Rupee"], a:"Pound Sterling"},
    {q: "Which gas do plants primarily use for photosynthesis?", opts:["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"], a:"Carbon Dioxide"},
    {q: "In which continent is Egypt mainly located?", opts:["Asia","Europe","Africa","South America"], a:"Africa"}
  ],
  technology: [
    {q:"HTML is used to structure content on the web. What does HTML stand for?", opts:["HyperText Markup Language","Home Tool Markup Language","Hyperlinks and Text Markup Language","Hyperlinking Text Management Language"], a:"HyperText Markup Language"},
    {q:"Which of these is a JavaScript runtime?", opts:["Node.js","Django","Laravel","Rails"], a:"Node.js"},
    {q:"Which company developed the React library?", opts:["Google","Facebook (Meta)","Microsoft","Apple"], a:"Facebook (Meta)"},
    {q:"What does 'HTTP' stand for?", opts:["HyperText Transfer Protocol","High Transfer Text Protocol","Hyperlink Transfer Tool Protocol","HyperText Transmission Protocol"], a:"HyperText Transfer Protocol"},
    {q:"Which storage type is fastest for data access?", opts:["HDD","SSD","Tape","DVD"], a:"SSD"},
    {q:"CSS is primarily used for...", opts:["Structuring content","Styling content","Storing data","Programming logic"], a:"Styling content"},
    {q:"What is 'API' an abbreviation for?", opts:["Application Programming Interface","Applied Program Input","Advanced Program Integration","Application Process Index"], a:"Application Programming Interface"},
    {q:"Which language is primarily used for building Android apps (officially supported)?", opts:["Swift","Kotlin","Ruby","Go"], a:"Kotlin"},
    {q:"Which protocol is commonly used to secure web traffic?", opts:["FTP","SSH","TLS/SSL","SMTP"], a:"TLS/SSL"},
    {q:"Which data structure uses LIFO order?", opts:["Queue","Stack","Tree","Graph"], a:"Stack"}
  ],
  science: [
    {q:"What is the chemical formula for water?", opts:["H2O","CO2","O2","NaCl"], a:"H2O"},
    {q:"Which organ pumps blood through the body?", opts:["Lungs","Brain","Heart","Liver"], a:"Heart"},
    {q:"What force keeps us on the ground?", opts:["Magnetism","Friction","Gravity","Electricity"], a:"Gravity"},
    {q:"What is the speed of light (approx) in vacuum?", opts:["3 x 10^8 m/s","3 x 10^6 m/s","3 x 10^5 m/s","3 x 10^7 m/s"], a:"3 x 10^8 m/s"},
    {q:"Which gas is most abundant in Earth's atmosphere?", opts:["Oxygen","Nitrogen","Carbon Dioxide","Helium"], a:"Nitrogen"},
    {q:"What is the basic unit of life?", opts:["Atom","Molecule","Cell","Organ"], a:"Cell"},
    {q:"What type of energy is stored in a stretched spring?", opts:["Kinetic","Thermal","Potential","Nuclear"], a:"Potential"},
    {q:"Which particle has a negative charge?", opts:["Proton","Electron","Neutron","Photon"], a:"Electron"},
    {q:"What do we call an animal that eats both plants and meat?", opts:["Herbivore","Carnivore","Omnivore","Detritivore"], a:"Omnivore"},
    {q:"What is the centre of an atom called?", opts:["Electron","Nucleus","Proton","Orbital"], a:"Nucleus"}
  ],
  geography: [
    {q:"Which is the largest continent by area?", opts:["Africa","Asia","Europe","Antarctica"], a:"Asia"},
    {q:"Which river is the longest in the world?", opts:["Amazon","Nile","Yangtze","Mississippi"], a:"Nile"},
    {q:"What is the capital city of Australia?", opts:["Sydney","Canberra","Melbourne","Brisbane"], a:"Canberra"},
    {q:"Mount Everest is located in which mountain range?", opts:["Andes","Rockies","Himalayas","Alps"], a:"Himalayas"},
    {q:"Which desert is the largest hot desert?", opts:["Gobi","Sahara","Kalahari","Thar"], a:"Sahara"},
    {q:"Which country has the largest population?", opts:["India","USA","China","Russia"], a:"China"},
    {q:"Which ocean is on the east coast of the United States?", opts:["Indian","Arctic","Atlantic","Pacific"], a:"Atlantic"},
    {q:"Which country is both in Europe and Asia?", opts:["Japan","Turkey","Australia","Brazil"], a:"Turkey"},
    {q:"What is the capital of Canada?", opts:["Toronto","Vancouver","Ottawa","Montreal"], a:"Ottawa"},
    {q:"Which line divides Earth into Northern and Southern Hemispheres?", opts:["Prime Meridian","Arctic Circle","Equator","Tropic of Cancer"], a:"Equator"}
  ],
  history: [
    {q:"Who was the first President of the United States?", opts:["Abraham Lincoln","George Washington","Thomas Jefferson","John Adams"], a:"George Washington"},
    {q:"In which year did World War II end?", opts:["1945","1939","1918","1963"], a:"1945"},
    {q:"The Renaissance began in which country?", opts:["France","Italy","England","Germany"], a:"Italy"},
    {q:"Who discovered penicillin?", opts:["Alexander Fleming","Marie Curie","Louis Pasteur","Gregor Mendel"], a:"Alexander Fleming"},
    {q:"Which ancient civilization built the pyramids?", opts:["Romans","Greeks","Egyptians","Mayans"], a:"Egyptians"},
    {q:"Who was known as the 'Maid of Orleans'?", opts:["Queen Elizabeth I","Joan of Arc","Catherine the Great","Cleopatra"], a:"Joan of Arc"},
    {q:"Which empire was ruled by Genghis Khan?", opts:["Roman Empire","Ottoman Empire","Mongol Empire","Persian Empire"], a:"Mongol Empire"},
    {q:"Where did the Industrial Revolution begin?", opts:["Germany","USA","Italy","Great Britain"], a:"Great Britain"},
    {q:"Who wrote the 'I Have a Dream' speech?", opts:["Nelson Mandela","Martin Luther King Jr.","Malcolm X","Rosa Parks"], a:"Martin Luther King Jr."},
    {q:"Which wall fell in 1989 marking the end of Cold War divisions?", opts:["Great Wall","Berlin Wall","Hadrian's Wall","Western Wall"], a:"Berlin Wall"}
  ],
  entertainment: [
    {q:"Who directed the movie 'Jurassic Park'?", opts:["Steven Spielberg","James Cameron","Christopher Nolan","Ridley Scott"], a:"Steven Spielberg"},
    {q:"Which band released the album 'Abbey Road'?", opts:["The Beatles","Queen","Pink Floyd","The Rolling Stones"], a:"The Beatles"},
    {q:"Which streaming platform produced 'Stranger Things'?", opts:["Hulu","Amazon Prime","Netflix","Disney+"], a:"Netflix"},
    {q:"Who played the character Iron Man in the MCU?", opts:["Chris Evans","Robert Downey Jr.","Mark Ruffalo","Chris Hemsworth"], a:"Robert Downey Jr."},
    {q:"Which award is given for achievements in film at the Academy Awards?", opts:["Grammy","Oscar","Tony","Emmy"], a:"Oscar"},
    {q:"Which animated movie features the song 'Let It Go'?", opts:["Moana","Frozen","Tangled","Coco"], a:"Frozen"},
    {q:"Who wrote 'The Lord of the Rings'?", opts:["C.S. Lewis","J.R.R. Tolkien","George R.R. Martin","J.K. Rowling"], a:"J.R.R. Tolkien"},
    {q:"Which TV show features a coffee shop called Central Perk?", opts:["How I Met Your Mother","Friends","Seinfeld","The Office"], a:"Friends"},
    {q:"Which actor starred as the lead in 'The Matrix' (1999)?", opts:["Keanu Reeves","Brad Pitt","Tom Cruise","Leonardo DiCaprio"], a:"Keanu Reeves"},
    {q:"Which musical instrument has keys, pedals and strings?", opts:["Guitar","Violin","Piano","Flute"], a:"Piano"}
  ]
};

// Application state
let state = {
  player: {name:'', age:'', gender:''},
  category: '',
  questions: [],
  currentIndex: 0,
  score: 0
};

// DOM refs
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const userForm = document.getElementById('user-form');
const startBtn = document.getElementById('start-btn');

const playerInfoEl = document.getElementById('player-info');
const progressEl = document.getElementById('progress');
const questionText = document.getElementById('question-text');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('next-btn');
const quitBtn = document.getElementById('quit-btn');

const resultText = document.getElementById('result-text');
const resultDetails = document.getElementById('result-details');
const restartBtn = document.getElementById('restart-btn');
const downloadBtn = document.getElementById('download-btn');

// Utilities
function shuffle(array){
  for(let i = array.length -1; i>0; i--){
    const j = Math.floor(Math.random()*(i+1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function pickCategoryQuestions(cat){
  const pool = QUESTIONS[cat] ? [...QUESTIONS[cat]] : [];
  shuffle(pool);
  // ensure 10 questions (if fewer, use all)
  return pool.slice(0, 10);
}

// Event handlers
userForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const form = new FormData(userForm);
  const name = form.get('name').trim();
  const age = form.get('age').trim();
  const gender = form.get('gender');
  const category = form.get('category');

  if(!name || !age || !category){
    alert('Please fill name, age and choose a category.');
    return;
  }

  state.player = {name, age, gender};
  state.category = category;
  state.questions = pickCategoryQuestions(category);
  state.currentIndex = 0;
  state.score = 0;

  startQuiz();
});

function startQuiz(){
  welcomeScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  renderPlayerInfo();
  renderQuestion();
}

function renderPlayerInfo(){
  playerInfoEl.textContent = `${state.player.name} • Age ${state.player.age} • ${capitalize(state.category)}`;
  updateProgress();
}

function updateProgress(){
  progressEl.textContent = `Question ${state.currentIndex + 1} of ${state.questions.length}`;
}

function renderQuestion(){
  clearAnswers();
  updateProgress();
  nextBtn.disabled = true;
  const item = state.questions[state.currentIndex];
  questionText.textContent = item.q;

  const options = shuffle([...item.opts]);
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(btn, item.a);
    answersEl.appendChild(btn);
  });
}

function clearAnswers(){
  answersEl.innerHTML = '';
}

function selectAnswer(btn, correctAnswer){
  // disable all buttons after selection
  Array.from(answersEl.children).forEach(b => b.classList.add('disabled'));
  if(btn.textContent === correctAnswer){
    btn.classList.add('correct');
    state.score++;
  } else {
    btn.classList.add('wrong');
    // highlight correct
    Array.from(answersEl.children).forEach(b => {
      if(b.textContent === correctAnswer) b.classList.add('correct');
    });
  }
  nextBtn.disabled = false;
}

nextBtn.addEventListener('click', ()=>{
  state.currentIndex++;
  if(state.currentIndex < state.questions.length){
    renderQuestion();
  } else {
    finishQuiz();
  }
});

quitBtn.addEventListener('click', ()=>{
  if(confirm('Are you sure you want to quit the quiz? Your progress will be lost.')) {
    resetToWelcome();
  }
});

restartBtn.addEventListener('click', ()=>{
  resetToWelcome();
});

downloadBtn.addEventListener('click', ()=>{
  downloadReport();
});

function finishQuiz(){
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  resultText.textContent = `${state.player.name} (Age ${state.player.age}) — You scored ${state.score} out of ${state.questions.length}`;
  resultDetails.innerHTML = `<p>Category: <strong>${capitalize(state.category)}</strong></p>
    <p>Correct: <strong>${state.score}</strong></p>
    <p>Incorrect: <strong>${state.questions.length - state.score}</strong></p>`;
}

function resetToWelcome(){
  welcomeScreen.classList.remove('hidden');
  quizScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  userForm.reset();
}

function downloadReport(){
  const report = {
    name: state.player.name,
    age: state.player.age,
    gender: state.player.gender,
    category: state.category,
    score: state.score,
    total: state.questions.length,
    date: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `quiz-report-${state.player.name.replace(/\s+/g,'_')}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function capitalize(s){return s.charAt(0).toUpperCase()+s.slice(1)}

// initial UI state
resetToWelcome();
