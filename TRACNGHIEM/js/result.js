const resRaw = localStorage.getItem('quizResult');
if(!resRaw){ 
  alert('Không có kết quả để hiển thị.'); 
  window.location.href='index.html'; 
}
const result = JSON.parse(resRaw);

const scoreBox = document.getElementById('scoreBox');
const wrongList = document.getElementById('wrongList');

const percent = Math.round((result.correctCount/result.total)*100);
scoreBox.innerHTML = `<h3>Chương: ${result.title}</h3>
  <p>Điểm: ${result.correctCount} / ${result.total} — ${percent}%</p>`;

// hiển thị tất cả câu
let allHtml = '';
result.answers.forEach((a, idx)=>{
  const chosen = a.selectedIndex !== null ? a.answers[a.selectedIndex].text : '<i>Không trả lời</i>';
  const correct = a.answers.find(x=>x.isCorrect)?.text || '(không có đáp án đúng)';
  if(a.isCorrect){
    allHtml += `<div class="correct">
      <div><strong>Câu ${idx+1}:</strong> ${a.question}</div>
      <div style="margin-top:6px"><strong>Bạn chọn:</strong> ${chosen}</div>
      <div style="margin-top:6px"><strong>Đáp án đúng:</strong> ${correct}</div>
    </div>`;
  } else {
    allHtml += `<div class="wrong">
      <div><strong>Câu ${idx+1}:</strong> ${a.question}</div>
      <div style="margin-top:6px"><strong>Bạn chọn:</strong> ${chosen}</div>
      <div style="margin-top:6px"><strong>Đáp án đúng:</strong> ${correct}</div>
    </div>`;
  }
});

wrongList.innerHTML = allHtml;

// back home
document.getElementById('backHome').addEventListener('click', ()=>{
  localStorage.removeItem('quizResult');
  localStorage.removeItem('selectedChapter');
  window.location.href='index.html';
});
