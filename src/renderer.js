// ------------ //
//  SC related  //
// ------------ //
async function getAccessToken() {
  const res = await fetch('https://api.soundcloud.com/oauth2/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: 'Jv5OG4gKURGfGbZQ6ORZcseoXO39YuF2',
      client_secret: 'iVC1kpY1vjSH2DMxpPCrGatnswQAdiVi'
    })
  });

  const data = await res.json();
  console.log("Your token:", data.access_token);
  return data.access_token;
}
getAccessToken();

const AuthToken = data.access_token;
const trackId = 123;

async function playSong() {
  let track = await fetch(`https://api.soundcloud.com/tracks/${trackId}`, {
    headers: { Authorization: `OAuth ${AuthToken}` }
  }).then(TInfo => TInfo.json());
}





document.addEventListener("DOMContentLoaded", () => {
  const playBtn = document.getElementById("play-btn");
  const songCoverFooter = document.getElementById("song-cover-footer");
  const songDetailTab = document.getElementById("song-details")


  playBtn.addEventListener("click", () => {
    console.log("Clicked play");
  });

  // Song details
  songCoverFooter.addEventListener("click", () => {
    if (songDetailTab.style.zIndex == "-1") {
      songDetailTab.style.zIndex = "11";
      songDetailTab.style.width = "308px"
      songDetailTab.style.height = "600px"
    } else {
      songDetailTab.style.zIndex = "-1";
      songDetailTab.style.width = "0"
      songDetailTab.style.height = "0"
    }
  })

})

