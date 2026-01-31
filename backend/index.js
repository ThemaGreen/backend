import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

async function getToken() {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Authorization":
        "Basic " +
        Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  return (await res.json()).access_token;
}

app.get("/spotify/playlist/:id", async (req, res) => {
  const token = await getToken();
  const r = await fetch(
    `https://api.spotify.com/v1/playlists/${req.params.id}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  res.json(await r.json());
});

app.listen(3000);
console.log("Server running on http://localhost:3000");