// GitHub OAuth за Decap CMS (стъпка 1): пренасочва към GitHub.
export default function handler(req, res) {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  if (!clientId) return res.status(500).send('Missing OAUTH_GITHUB_CLIENT_ID');
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const redirect = `https://${host}/api/callback`;
  const url = `https://github.com/login/oauth/authorize?client_id=${clientId}&scope=repo,user&redirect_uri=${encodeURIComponent(redirect)}`;
  res.writeHead(302, { Location: url });
  res.end();
}
