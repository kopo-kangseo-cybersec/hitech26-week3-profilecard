document.addEventListener('DOMContentLoaded', () => {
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

  const profileImg = document.getElementById('profile-img');
  profileImg.addEventListener('error', () => {
    profileImg.src = 'https://cdn-icons-png.flaticon.com/512/149/149071.png';
  });
});