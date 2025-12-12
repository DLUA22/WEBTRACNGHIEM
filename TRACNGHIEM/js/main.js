document.getElementById('btnStart').addEventListener('click', ()=>{
  localStorage.removeItem('selectedChapter');
  window.location.href = 'select-chapter.html';
});

const searchInput = document.getElementById('searchInput');
document.getElementById('btnSearch').addEventListener('click', doSearch);
searchInput.addEventListener('keydown', e => { if(e.key === 'Enter') doSearch(); });

function doSearch(){
  const q = searchInput.value.trim().toLowerCase();
  const out = document.getElementById('searchResults');
  out.innerHTML = '';
  if(!q){
    out.innerHTML = `<p class="muted">Nhập từ khóa để tìm câu hỏi trong tất cả chapter.</p>`;
    return;
  }

  const results = [];
  chapters.forEach(ch => {
    ch.questions.forEach((ques, idx) => {
      if(ques.question.toLowerCase().includes(q) || ques.answers.some(a=>a.text.toLowerCase().includes(q))){
        results.push({ chapterId: ch.id, chapterTitle: ch.title, question: ques.question, qIndex: idx+1 });
      }
    });
  });

  if(results.length === 0){
    out.innerHTML = `<p>Không tìm thấy câu hỏi phù hợp.</p>`;
    return;
  }

  const list = document.createElement('div');
  results.slice(0,50).forEach(r=>{
    const el = document.createElement('div');
    el.className = 'card';
    el.style.marginTop = '10px';
    el.innerHTML = `<strong>${r.chapterTitle}</strong> — Câu ${r.qIndex}: ${r.question}
      <div style="margin-top:8px;">
        <button class="btn" type="button" data-ch="${r.chapterId}">Làm chương này</button>
      </div>`;
    list.appendChild(el);
  });
  out.appendChild(list);
};

// Event delegation cho nút "Làm chương này"
document.getElementById('searchResults').addEventListener('click', e=>{
  if(e.target.matches('button[data-ch]')){
    localStorage.setItem('selectedChapter', e.target.getAttribute('data-ch'));
    window.location.href = 'quiz.html';
  }
});
