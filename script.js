const url = "https://api.github.com/users";

const searchInputEle = document.getElementById("searchInput");
const searchBtn = document.getElementById("btnsearch");

const profileContainerel = document.getElementById('profileContainer')

const loadingel = document.getElementById('loading')

const generateProfile = (profile) => {
  return `
   <div class="profile-box">
        <div class="top-section">
          <div class="left">
            <div class="avatar">
              <img
                src= "${profile.avatar_url}"
                alt="Avataar" />
            </div>
            <div class="self">
              <h1>${profile.name}</h1>
              <h2>${profile.login}</h2>
            </div>
          </div>
          <a href="${profile.html_url}">
          <button class="primary-btn">Check Profile</button>
          </a>
        </div>

        <!-- About section -->
        <div class="about">
          <h2>About</h2>
          <p>${profile.bio}</p>
        </div>

        <!-- Status items -->
        <div class="status">
          <div class="status-item">
            <h3>Followers</h3>
            <p>${profile.followers}</p>
          </div>
          <div class="status-item">
            <h3>Followings</h3>
            <p>${profile.following}</p>
          </div>
          <div class="status-item">
            <h3>Repos</h3>
            <p>${profile.public_repos}</p>
          </div>
        </div>
      </div>) `;
};

const fetchProfile = async () => {
  const username = searchInputEle.value;

  loadingel.innerText = 'loading....'
  loadingel.style.color = 'black'

  try {
    const response = await fetch(`${url}/${username}`);
    const data = await response.json();
    if(response.ok){
        loadingel.innerText = ''
        profileContainerel.innerHTML = generateProfile(data)
    }else{
        loadingel.innerHTML = data.message
        loadingel.style.color = 'red'

    }
    console.log("Data is", data);
  } catch (error) {
    console.log({ error });
    loadingel.innerHTML=''
  }
};

searchBtn.addEventListener("click", fetchProfile);
