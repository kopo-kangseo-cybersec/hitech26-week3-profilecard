document.addEventListener('DOMContentLoaded', () => {
  // 팔로우 버튼 관련
  const followBtn = document.getElementById('follow-btn');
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

  // 프로필 이미지 로드 실패시 대체 이미지 처리
  const profileImg = document.getElementById('profile-img');
  profileImg.addEventListener('error', () => {
    profileImg.src = 'https://cdn-icons-png.flaticon.com/512/149/149071.png';
  });

  // 다크 모드 토글 기능
  const themeToggle = document.getElementById('themeToggle');
  const profileCard = document.getElementById('profileCard');
  const body = document.body;

  themeToggle.addEventListener('click', () => {
    // dark-mode 클래스 토글
    profileCard.classList.toggle('dark-mode');
    body.classList.toggle('dark-mode');

    // 아이콘 변경 (달 <-> 해)
    const icon = themeToggle.querySelector('i');
    if (profileCard.classList.contains('dark-mode')) {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
    } else {
      icon.classList.remove('fa-sun');
      icon.classList.add('fa-moon');
    }
  });
});