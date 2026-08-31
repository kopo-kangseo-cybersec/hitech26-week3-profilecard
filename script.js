document.addEventListener('DOMContentLoaded', () => {
  // 팔로우 버튼 기능
  const followBtn = document.getElementById('followBtn');
  let isFollowing = false;

  followBtn.addEventListener('click', () => {
    isFollowing = !isFollowing;

    if (isFollowing) {
      followBtn.textContent = '팔로잉';
      followBtn.classList.add('following');
    } else {
      followBtn.textContent = '팔로우';
      followBtn.classList.remove('following');
    }
  });

  // 다크/라이트 모드 전환 기능
  const themeToggle = document.getElementById('themeToggle');
  const toggleIcon = themeToggle.querySelector('i');

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    // 아이콘 변경 (해 <-> 달)
    if (document.body.classList.contains('dark-mode')) {
      toggleIcon.classList.remove('fa-moon');
      toggleIcon.classList.add('fa-sun');
    } else {
      toggleIcon.classList.remove('fa-sun');
      toggleIcon.classList.add('fa-moon');
    }
  });
});