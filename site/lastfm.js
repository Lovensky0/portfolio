/* Please, DO NOT STEAL MY API KEY 
- winesch
*/
const LASTFM_USER = "YOUR_USERNAME";
const LASTFM_API_KEY = "";

const coverEl = document.getElementById("track-cover");
const nameEl = document.getElementById("track-name");
const artistEl = document.getElementById("track-artist");
const whenEl = document.getElementById("track-when");

window.lastListened = { at: null, nowPlaying: false };

const NO_COVER = "2a96cbd8b46e442fc41c2b86b821562f";

const whenFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  dateStyle: "medium",
  timeStyle: "short",
  timeZoneName: "short"
});

async function loadLastTrack() {
  if (LASTFM_USER === "YOUR_USERNAME" || LASTFM_API_KEY === "YOUR_API_KEY") {
    nameEl.textContent = "Add your Last.fm username and API key in lastfm.js.";
    return;
  }

  try {
    const url = "https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks"
      + "&user=" + encodeURIComponent(LASTFM_USER)
      + "&api_key=" + encodeURIComponent(LASTFM_API_KEY)
      + "&format=json&limit=1";
    const res = await fetch(url);
    const data = await res.json();
    const track = data.recenttracks.track[0];
    const nowPlaying = !!(track["@attr"] && track["@attr"].nowplaying === "true");

    nameEl.textContent = track.name;
    artistEl.textContent = track.artist["#text"];

    const images = track.image || [];
    const cover = images.length ? images[images.length - 1]["#text"] : "";
    if (cover && cover.indexOf(NO_COVER) === -1) {
      coverEl.src = cover;
      coverEl.hidden = false;
    }

    if (nowPlaying) {
      whenEl.textContent = "Listening now";
      window.lastListened = { at: null, nowPlaying: true };
    } else {
      const playedAt = Number(track.date.uts) * 1000;
      whenEl.textContent = "Last listened " + whenFormat.format(new Date(playedAt));
      window.lastListened = { at: playedAt, nowPlaying: false };
    }
  } catch (err) {
    nameEl.textContent = "Couldn’t load the last track.";
  }
}

loadLastTrack();
