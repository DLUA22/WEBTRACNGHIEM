function shuffle(array){
  for(let i=array.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// chapter
const selected = localStorage.getItem('selectedChapter');
if(!selected){
  alert('Chưa chọn chapter.');
  window.location.href = 'select-chapter.html';
}
const chapter = chapters.find(c=>String(c.id) === String(selected));
if(!chapter){ alert('Chapter không tồn tại.'); window.location.href='select-chapter.html'; }

document.getElementById('chapterTitle').innerText = chapter.title;

// prepare questions
let questions = JSON.parse(JSON.stringify(chapter.questions));
shuffle(questions);
questions.forEach(q=>shuffle(q.answers));

const total = questions.length;
let current = 0;
let marked = new Set();
const answers = new Array(total).fill(null);

const progressEl = document.getElementById('progress');
const questionArea = document.getElementById('questionArea');
const navNumbers = document.getElementById('navNumbers');

// render nav numbers
function renderNavNumbers(){
  navNumbers.innerHTML = '';
  for(let i=0;i<total;i++){
    const b = document.createElement('div');
    b.className = 'num' 
      + (answers[i]!==null?' answered':'') 
      + (marked.has(i)?' marked':'') 
      + (i===current?' current':'');
    b.innerText = i+1;
    b.title = 'Đi tới câu ' + (i+1);
    b.addEventListener('click', ()=>{ current=i; renderQuestion(); });
    navNumbers.appendChild(b);
  }
}

// render question
function renderQuestion(){
  progressEl.innerText = `Câu ${current+1}/${total}`;
  const q = questions[current];
  const html = [];
  html.push(`<div style="font-weight:600">Câu ${current+1}:</div>`);
  html.push(`<div style="margin-top:8px">${q.question}</div>`);

if (q.image) {
  html.push(`
    <div class="question-image" style="margin-top:12px; text-align:center">
      <img src="${q.image}" style="max-width:100%; width:340px; border:1px solid #ccc; border-radius:6px; padding:4px; background:#fff"/>
    </div>
  `);
}

  html.push('<div class="answers">');
  q.answers.forEach((a, idx)=>{
    const checked = answers[current]===idx?'checked':'';
    html.push(`<label class="answer"><input type="radio" name="ans" value="${idx}" ${checked}/> ${a.text}</label>`);
  });
  html.push('</div>');
  questionArea.innerHTML = html.join('');

  questionArea.querySelectorAll('input[name="ans"]').forEach(r=>{
    r.addEventListener('change', e=>{
      answers[current] = parseInt(e.target.value,10);
      renderNavNumbers();
      updateProgressBar();
    });
  });

  renderNavNumbers();
  updateProgressBar();
}

// next/prev buttons
document.getElementById('nextBtn').addEventListener('click', ()=>{ if(current<total-1){ current++; renderQuestion(); } });
document.getElementById('prevBtn').addEventListener('click', ()=>{ if(current>0){ current--; renderQuestion(); } });

// mark button
document.getElementById('markBtn').addEventListener('click', ()=>{
  if(marked.has(current)) marked.delete(current); else marked.add(current);
  renderNavNumbers();
});

// submit
document.getElementById('submitBtn').addEventListener('click', ()=>{
  if(!confirm('Bạn có chắc muốn nộp bài?')) return;
  const result = { chapterId: chapter.id, title: chapter.title, total, answers: [], correctCount: 0 };
  for(let i=0;i<total;i++){
    const sel = answers[i];
    const q = questions[i];
    const selectedIsCorrect = sel!==null && q.answers[sel]?.isCorrect===true;
    if(selectedIsCorrect) result.correctCount++;
    result.answers.push({
      question: q.question,
      answers: q.answers,
      selectedIndex: sel,
      isCorrect: selectedIsCorrect
    });
  }
  localStorage.setItem('quizResult', JSON.stringify(result));
  window.location.href = 'result.html';
});

// TIMER
let timeLeft = 45*60;
const timerEl = document.getElementById('timer');
function formatTime(s){ const mm = String(Math.floor(s/60)).padStart(2,'0'); const ss = String(s%60).padStart(2,'0'); return mm+':'+ss; }
timerEl.innerText = 'Thời gian: '+formatTime(timeLeft);
const timerInterval = setInterval(()=>{
  timeLeft--;
  timerEl.innerText = 'Thời gian: '+formatTime(timeLeft);
  if(timeLeft<=0){ clearInterval(timerInterval); alert('Hết thời gian!'); document.getElementById('submitBtn').click(); }
},1000);

// progress bar
const progressBarEl = document.createElement('div');
progressBarEl.className = 'progressbar';
progressBarEl.innerHTML = '<span></span>';
document.querySelector('.quiz-header').appendChild(progressBarEl);
function updateProgressBar(){
  const answered = answers.filter(a=>a!==null).length;
  const pct = Math.round((answered/total)*100);
  progressBarEl.firstElementChild.style.width = pct+'%';
}

// initial render
renderQuestion();
