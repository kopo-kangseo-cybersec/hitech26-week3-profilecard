document.addEventListener('DOMContentLoaded', () => {
  const followBtn = document.getElementById('follow-btn');
  let isFollowing = false;

  // 팔로우 버튼 클릭 토글 동작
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

  // 프로필 이미지 엑박 방지 (기본 이미지 로드 실패 시 대체 이미지 설정)
  const profileImg = document.getElementById('profile-img');
  profileImg.addEventListener('error', () => {
    profileImg.src = 'https://cdn-icons-png.flaticon.com/512/149/149071.png';
  });
});