const container = document.getElementById('chapters');

// render chapter cards
chapters.forEach(ch=>{
  const d = document.createElement('div');
  d.className = 'chapter-card';
  d.innerHTML = `
    <strong>${ch.title}</strong>
    <div style="font-size:13px;color:#666;margin-top:6px">${ch.questions.length} câu</div>
  `;
  d.addEventListener('click', ()=>{
    localStorage.setItem('selectedChapter', ch.id);
    localStorage.removeItem('quizState'); // reset previous quiz
    window.location.href = 'quiz.html';
  });
  container.appendChild(d);
});

// back button
document.getElementById('backIndex').addEventListener('click', ()=>{
  window.location.href = 'index.html';
});
