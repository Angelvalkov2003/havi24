// GitHub OAuth за Decap CMS (стъпка 2): разменя code за token и го връща на CMS прозореца.
export default async function handler(req, res) {
  const code = new URL(req.url, 'http://x').searchParams.get('code');
  let status = 'error';
  let content = { error: 'Missing code' };
  if (code) {
    try {
      const r = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: process.env.OAUTH_GITHUB_CLIENT_ID,
          client_secret: process.env.OAUTH_GITHUB_CLIENT_SECRET,
          code,
        }),
      });
      const data = await r.json();
      if (data.access_token) { status = 'success'; content = { token: data.access_token, provider: 'github' }; }
      else content = { error: data.error_description || 'OAuth error' };
    } catch (e) { content = { error: String(e) }; }
  }
  const msg = JSON.stringify(`authorization:github:${status}:${JSON.stringify(content)}`);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(`<!doctype html><html><body><script>
(function(){
  function receive(e){ window.opener.postMessage(${msg}, e.origin); window.removeEventListener('message', receive); }
  window.addEventListener('message', receive, false);
  window.opener.postMessage('authorizing:github', '*');
})();
</script></body></html>`);
}
