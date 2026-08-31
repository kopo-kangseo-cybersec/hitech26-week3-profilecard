document.addEventListener('DOMContentLoaded', () => {
  const followBtn = document.getElementById('followBtn');
  const likeBtn = document.getElementById('likeBtn');
  const likeCountEl = document.getElementById('likeCount');
  const themeToggleBtn = document.getElementById('themeToggle');

  let isFollowing = false;
  let count = 0;

  // 다크모드 토글 이벤트
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const icon = themeToggleBtn.querySelector('i');
      
      if (document.body.classList.contains('dark-mode')) {
        icon.className = 'fa-solid fa-sun';
      } else {
        icon.className = 'fa-solid fa-moon';
      }
    });
  }

  // 팔로우 버튼 토글 이벤트
  if (followBtn) {
    followBtn.addEventListener('click', () => {
      isFollowing = !isFollowing;
      if (isFollowing) {
        followBtn.textContent = '팔로잉';
        followBtn.classList.add('btn-following');
      } else {
        followBtn.textContent = '팔로우';
        followBtn.classList.remove('btn-following');
      }
    });
  }

  // 좋아요 카운터 증가 이벤트
  if (likeBtn) {
    likeBtn.addEventListener('click', () => {
      count += 1;
      likeCountEl.textContent = count;
    });
  }
});