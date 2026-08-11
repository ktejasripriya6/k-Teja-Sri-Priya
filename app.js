const upload = document.getElementById('leaf-upload');
const preview = document.getElementById('preview');
const empty = document.getElementById('upload-empty');
const replace = document.getElementById('replace-photo');
const dropzone = document.getElementById('dropzone');
const result = document.getElementById('result');
const analyze = document.getElementById('analyze');
const toast = document.getElementById('toast');

function showPhoto(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = e => {
    preview.src = e.target.result;
    preview.style.display = 'block';
    empty.style.display = 'none';
    replace.style.display = 'block';
  };
  reader.readAsDataURL(file);
}
upload.addEventListener('change', e => showPhoto(e.target.files[0]));
replace.addEventListener('click', e => { e.preventDefault(); upload.click(); });
['dragenter','dragover'].forEach(event => dropzone.addEventListener(event, e => { e.preventDefault(); dropzone.classList.add('dragging'); }));
['dragleave','drop'].forEach(event => dropzone.addEventListener(event, e => { e.preventDefault(); dropzone.classList.remove('dragging'); }));
dropzone.addEventListener('drop', e => showPhoto(e.dataTransfer.files[0]));
analyze.addEventListener('click', () => {
  analyze.innerHTML = '<span>✦</span> Reading field signals…';
  analyze.disabled = true;
  setTimeout(() => {
    result.classList.remove('hidden');
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    analyze.innerHTML = '<span>✓</span> Advisory ready';
  }, 700);
});
document.getElementById('save-plan').addEventListener('click', () => {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
});
