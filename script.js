const main = document.querySelector('main');
const voicesSelect = document.getElementById('voices');
const textarea = document.getElementById('text');
const readBtn = document.getElementById('read');
const toggleBtn = document.getElementById('toggle');
const closeBtn = document.getElementById('close');

const data = [
  {
    image: './img/drink.jpg',
    text: "I'm Thirsty"
  },
  {
    image: './img/food.jpg',
    text: "I'm Hungry"
  },
  {
    image: './img/tired.jpg',
    text: "I'm Tired"
  },
  {
    image: './img/hurt.jpg',
    text: "I'm Hurt"
  },
  {
    image: './img/happy.jpg',
    text: "I'm Happy"
  },
  {
    image: './img/angry.jpg',
    text: "I'm Angry"
  },
  {
    image: './img/sad.jpg',
    text: "I'm Sad"
  },
  {
    image: './img/scared.jpg',
    text: "I'm Scared"
  },
  {
    image: './img/outside.jpg',
    text: 'I Want To Go Outside'
  },
  {
    image: './img/home.jpg',
    text: 'I Want To Go Home'
  },
  {
    image: './img/school.jpg',
    text: 'I Want To Go To School'
  },
  {
    image: './img/grandma.jpg',
    text: 'I Want To Go To Grandmas'
  }
];

data.forEach(createBox);

// Create speech boxes
function createBox(item) {
  const box = document.createElement('div');

  const { image, text } = item;

  box.classList.add('box');
  box.setAttribute('tabindex', '0');
  box.setAttribute('role', 'button');

  box.innerHTML = `
    <img src="${image}" alt="${text}" />
    <p class="info">${text}</p>
  `;

  function activate() {
    setTextMessage(text);
    speakText();

    // Add active effect
    box.classList.add('active');
    setTimeout(() => box.classList.remove('active'), 800);
  }

  box.addEventListener('click', activate);
  box.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activate();
    }
  });

  main.appendChild(box);
}

const speechSupported = 'speechSynthesis' in window;

// Store voices
let voices = [];
let message;

if (speechSupported) {
  // Init speech synth
  message = new SpeechSynthesisUtterance();

  // Voices changed
  speechSynthesis.addEventListener('voiceschanged', getVoices);

  getVoices();
} else {
  const notice = document.createElement('p');
  notice.className = 'unsupported-msg';
  notice.textContent =
    "Text-to-speech isn't supported in this browser — the phrase tiles won't speak.";
  document.querySelector('h1').insertAdjacentElement('afterend', notice);
}

function getVoices() {
  voicesSelect.innerHTML = '';
  voices = speechSynthesis.getVoices();

  voices.forEach(voice => {
    const option = document.createElement('option');

    option.value = voice.name;
    option.innerText = `${voice.name} ${voice.lang}`;

    voicesSelect.appendChild(option);
  });
}

// Set text
function setTextMessage(text) {
  if (!speechSupported) return;
  message.text = text;
}

// Speak text
function speakText() {
  if (!speechSupported) return;
  speechSynthesis.speak(message);
}

// Set voice
function setVoice(e) {
  if (!speechSupported) return;
  message.voice = voices.find(voice => voice.name === e.target.value);
}

// Toggle text box
toggleBtn.addEventListener('click', () =>
  document.getElementById('text-box').classList.toggle('show')
);

// Close button
function closeTextBox() {
  document.getElementById('text-box').classList.remove('show');
}

closeBtn.addEventListener('click', closeTextBox);
closeBtn.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    closeTextBox();
  }
});

// Change voice
voicesSelect.addEventListener('change', setVoice);

// Read text button
readBtn.addEventListener('click', () => {
  setTextMessage(textarea.value);
  speakText();
});
