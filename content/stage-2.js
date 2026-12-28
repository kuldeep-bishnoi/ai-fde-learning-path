window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "stage-2",
  track: "fde",
  num: "Stage 2",
  title: "FDE skills: integration, deployment & customer delivery",
  time: "months 3–8",
  lede: "The engineering that makes a pilot survive inside a real customer: their login system, their APIs, their network, their security team and their production incidents. Every integration lesson runs real code against local mock servers and shows the actual HTTP traffic.",
  tools: ["OAuth 2.0 + PKCE", "OpenID Connect", "SAML 2.0", "SCIM 2.0", "HTTP status codes", "Problem Details (RFC 9457)", "cursor pagination", "429 + Retry-After", "webhooks + HMAC", "idempotency keys", "backoff with jitter", "envelope encryption (KMS)", "Helm", "Terraform", "air-gap bundles", "SSE sidebar", "MCP server", "decision docs", "file manifests + data-quality checks"],
  why: `<p>Stage 1 taught you to find the right problem and scope a pilot with a customer such as Riverside FC, the fictional club used throughout this course. This stage is about what happens next: the pilot has to plug into the club's systems. Their staff sign in through the club's identity system. Their members live in a ticketing platform with rate limits. Their security team will not let anything talk to the internet. Something will break on a match night.</p>
<p>These are the technical areas FDE interviews probe: "walk me through the OAuth authorization code flow", "when do you return 409 and when 422?", "it works in staging but fails at the customer; how do you debug it?", "the customer is air-gapped; how do you ship?", "three things are broken at once; what first?". A backend engineer who has only shipped inside one company's cloud usually has gaps exactly here.</p>
<p>Every technical lesson below runs real code on this machine: a fake authorization server, a SCIM endpoint, an API that returns every common status code, a rate-limited paginated API, a Go webhook receiver, a TLS server signed by a private certificate authority, a sync bug that only appears under concurrent writes, and a Helm chart checked against its schema. The outputs on the page are copied from those runs by a build script. Where a tool was not available (helm, terraform, a Kubernetes cluster), the lesson says so.</p>`,
  lessons: [
    {
      t: "Enterprise login from zero: OAuth 2.0, PKCE and OpenID Connect",
      zero: `<p>In Stage 1 you scoped a pilot with Riverside FC: a scouting assistant for their analysts. The first question from the club's IT team is always the same: "Does it work with our single sign-on?" They do not want another password. They want staff to log in through the club's own identity system, so that IT can switch an account off in one place.</p>
<p>Here is that login, run for real against a local fake of the club's identity server. Five things happen.</p>
<p><b>1. Our app sends the browser to the identity server</b> with this URL:</p>
<pre class="snip">http://127.0.0.1:18701/authorize?response_type=code&amp;client_id=riverside-scout-app&amp;redirect_uri=http%3A%2F%2F127.0.0.1%3A18703%2Fcallback&amp;scope=openid+email+reports.read&amp;state=twIeCxiYjYK2um2S&amp;nonce=82yPcaqFpEnxnBv0&amp;code_challenge=V3r1QOW4hv8t7vmnnzqU0S4z_1M-4xDp19MvSCNFdwM&amp;code_challenge_method=S256</pre>
<p><b>2. The user signs in there</b> (our fake skips the password screen) and the identity server sends the browser back to our app with a one-time code:</p>
<pre class="snip">HTTP/1.1 302 Found
Location: http://127.0.0.1:18703/callback?code=PorFVv0t26egPqYq_wD5SQ&amp;state=twIeCxiYjYK2um2S</pre>
<p><b>3. Our server swaps the code for tokens</b> (shown in full below). <b>4. It reads the ID token</b>, which says who logged in:</p>
<pre class="snip">{
 "iss": "http://127.0.0.1:18701",
 "aud": "riverside-scout-app",
 "iat": 1797943889,
 "exp": 1797944189,
 "nonce": "82yPcaqFpEnxnBv0",
 "sub": "u-4821",
 "email": "priya.n@riversidefc.example",
 "name": "Priya N",
 "groups": [
  "scouts"
 ]
}</pre>
<p><b>5. It calls the scouting API</b> with the access token and gets <code>200 OK</code> and the reports.</p>
<p>Two attacks were also tried. Sending the same code again was refused with <code>400 invalid_grant: code already used</code>. A stolen code redeemed without the app's secret was refused with <code>400 invalid_grant: PKCE verification failed</code>.</p>
<p>The standard behind steps 1–3 and 5 is <b>OAuth 2.0</b>: a way for an app to get a limited, short-lived permission (a <b>token</b>) from the system that manages accounts, without ever seeing the user's password. That system is the <b>identity provider (IdP)</b>, for example Microsoft Entra ID, Okta or Keycloak. Step 4 is <b>OpenID Connect (OIDC)</b>, a thin layer on top of OAuth that adds an <b>ID token</b>: a signed statement of who the user is.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="OAuth 2.0 authorization code flow with PKCE, built step by step with the real values from the run"><g data-s="1"><rect class="n" x="18" y="10" width="124" height="44" rx="10"/><use href="#i-person" x="26" y="18" width="28" height="28" class="ico"/><text class="t-l" x="94" y="38" text-anchor="middle">Browser</text><rect class="n-ai" x="208" y="10" width="124" height="44" rx="10"/><use href="#i-db" x="216" y="18" width="28" height="28" class="ico-ai"/><text class="t-l" x="284" y="38" text-anchor="middle">Club IdP</text><rect class="n" x="408" y="10" width="124" height="44" rx="10"/><use href="#i-gear" x="416" y="18" width="28" height="28" class="ico"/><text class="t-l" x="484" y="38" text-anchor="middle">Our app</text><rect class="n" x="578" y="10" width="124" height="44" rx="10"/><use href="#i-doc" x="586" y="18" width="28" height="28" class="ico"/><text class="t-l" x="654" y="38" text-anchor="middle">API</text><path class="ln" d="M 80 54 L 80 400"/><path class="ln" d="M 270 54 L 270 400"/><path class="ln" d="M 470 54 L 470 400"/><path class="ln" d="M 640 54 L 640 400"/></g><g data-s="2"><rect class="n-ai" x="406" y="66" width="128" height="40" rx="8"/><text class="t-m" x="470" y="82" text-anchor="middle">code_verifier</text><text class="t-m" x="470" y="97" text-anchor="middle">SN44DL… stays here</text><path class="ar-d" d="M 80 112 L 266 112"/><text class="t-m" x="175" y="90" text-anchor="middle">GET /authorize?…</text><text class="t-m" x="175" y="104" text-anchor="middle">code_challenge=V3r1QOW4…</text></g><g data-s="3"><path class="ar-d" d="M 270 158 L 84 158"/><text class="t-m" x="175" y="138" text-anchor="middle">302 Location:</text><text class="t-m" x="175" y="152" text-anchor="middle">/callback?code=PorFVv0t…</text><path class="ar-d" d="M 80 196 L 466 196"/><text class="t-m" x="370" y="188" text-anchor="middle">GET /callback?code=PorFVv…</text></g><g data-s="4"><path class="ar" d="M 470 240 L 274 240"/><text class="t-m" x="370" y="220" text-anchor="middle">POST /token  code +</text><text class="t-m" x="370" y="234" text-anchor="middle">code_verifier=SN44DL…</text><rect class="n-ai" x="176" y="250" width="188" height="26" rx="8"/><text class="t-s" x="270" y="267" text-anchor="middle">SHA-256(verifier) = challenge?</text></g><g data-s="5"><path class="ar" d="M 270 312 L 466 312"/><text class="t-m" x="370" y="292" text-anchor="middle">200 access_token,</text><text class="t-m" x="370" y="306" text-anchor="middle">id_token, expires_in 600</text><text class="t-n" x="370" y="330" text-anchor="middle">sub u-4821 · Priya N</text></g><g data-s="6"><path class="ar" d="M 470 362 L 636 362"/><text class="t-m" x="555" y="342" text-anchor="middle">GET /v1/scouting-reports</text><text class="t-m" x="555" y="355" text-anchor="middle">Bearer access_token</text><text class="t-b" x="555" y="386" text-anchor="middle">200 reports</text><path class="ar" d="M 640 394 L 474 394"/></g><g data-s="7"><rect class="n-warn" x="10" y="418" width="345" height="50" rx="10"/><use href="#i-cross" x="22" y="429" width="28" height="28" class="ico-warn"/><text class="t-b" x="60" y="438">Same code sent again</text><text class="t-m" x="60" y="456">400 invalid_grant: code already used</text><rect class="n-warn" x="365" y="418" width="345" height="50" rx="10"/><use href="#i-cross" x="375" y="429" width="28" height="28" class="ico-warn"/><text class="t-b" x="412" y="438">Stolen code, no verifier</text><text class="t-m" x="412" y="456">400 invalid_grant: PKCE verification failed</text></g></svg>`, steps: ["Four parties take part: Priya's browser, the club's identity provider (IdP, here a local fake), our app's server and the scouting API. Each vertical line is one of them over time.", "Our server makes a random code_verifier (64 characters, starting SN44DL…) and keeps it. The browser is sent to the IdP's /authorize URL carrying only its hash, code_challenge=V3r1QOW4…, plus state and nonce. Dashed arrows go through the browser, where anyone on the device can see them.", "Priya signs in at the IdP (our fake skips the password screen), which answers 302 and sends the browser back to our /callback with a one-time code, PorFVv0t…. The browser passes that code on to our server.", "Now server to server (solid arrow): our app posts the code together with the secret code_verifier to /token. The IdP hashes the verifier with SHA-256 and checks that it matches the challenge it saw in step 2.", "It matches, so the IdP answers 200 with an access token and an ID token, valid for 600 seconds (expires_in 600). The ID token says who logged in: sub u-4821, Priya N.", "Our app calls GET /v1/scouting-reports with the access token in the Authorization: Bearer header, and the API answers 200 with the reports.", "The two attacks from the run: sending the same code again gave 400 invalid_grant: code already used; a stolen code redeemed without the verifier gave 400 invalid_grant: PKCE verification failed."], cap: "The real login run as a sequence: dashed arrows travel through the browser (front channel), solid arrows are server to server (back channel). Values are the first characters of the real ones." },
      how: `<h4>The words, defined once</h4>
<p>The <b>client</b> is our app. The <b>authorization server</b> is the IdP's part that issues tokens. The <b>resource server</b> is the API that accepts them. A <b>scope</b> is a named permission the app asks for (here <code>reports.read</code>). The <b>redirect URI</b> is the address the IdP sends the browser back to; it must match a registered value exactly.</p>
<h4>Step 1: the authorize request</h4>
<p>The URL above carries three random values. <code>state</code> (<code>twIeCxiYjYK2um2S</code>) is checked when the browser comes back, so another site cannot inject its own login into ours. <code>nonce</code> is copied by the IdP into the ID token, so an old ID token cannot be replayed. The third is the PKCE pair (Proof Key for Code Exchange, pronounced "pixy"):</p>
<div class="formula">code_verifier = SN44DLcZ0NTPDgGP44xO…   (64 random characters, kept on our server)<br>code_challenge = base64url(SHA-256(code_verifier)) = V3r1QOW4hv8t7vmnnzqU0S4z_1M-4xDp19MvSCNFdwM</div>
<p>SHA-256 is a one-way hash: easy to compute from the verifier, impossible to reverse. base64url is base64 with URL-safe characters and no padding, so the result can sit in a URL.</p>
<p>Only the challenge travels through the browser. The verifier stays with us.</p>
<h4>Step 3: the token exchange</h4>
<p>Our server posts the code and the verifier directly to the IdP. The IdP hashes the verifier and compares it with the challenge it saw in step 1. This is the real exchange (tokens shortened for display):</p>
<pre class="snip">POST /token HTTP/1.1
Host: 127.0.0.1:18701
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&amp;code=PorFVv0t26egPqYq_wD5SQ&amp;redirect_uri=http%3A%2F%2F127.0.0.1%3A18703%2Fcallback&amp;client_id=riverside-scout-app&amp;code_verifier=SN44DLcZ0NTPDgGP44xOcoCJGTLViT-7f4K-7EWe4D-_SYVRB6FysJ9rPa9_gP_k

HTTP/1.1 200 OK
Cache-Control: no-store
Content-Type: application/json

{
 "access_token": "eyJhbGciOiJSUzI1NiIsImtpZCI6…syqyhQ",
 "token_type": "Bearer",
 "expires_in": 600,
 "id_token": "eyJhbGciOiJSUzI1NiIsImtpZCI6…zK5rSw",
 "scope": "openid email reports.read"
}</pre>
<p><code>Cache-Control: no-store</code> tells proxies not to keep a copy. <code>expires_in: 600</code> means the access token works for 10 minutes.</p>
<h4>What is inside a token</h4>
<p>Both tokens are <b>JWTs</b> (JSON Web Tokens): three base64url pieces joined by dots, <code>header.payload.signature</code>. In this run the ID token's pieces were 68 + 282 + 342 characters long. The header says how it was signed and with which key:</p>
<pre class="snip">{"alg": "RS256", "kid": "riverside-key-1", "typ": "JWT"}</pre>
<p><code>RS256</code> is an RSA signature: the IdP signs with a private key, and anyone can check it with the public key published at the <code>jwks_uri</code> (the JSON Web Key Set). <code>kid</code> says which key to use. The access token's payload is different from the ID token's:</p>
<pre class="snip">{
 "iss": "http://127.0.0.1:18701",
 "sub": "u-4821",
 "aud": "scouting-api",
 "scope": "reports.read",
 "client_id": "riverside-scout-app",
 "iat": 1797943889,
 "exp": 1797944489
}</pre>
<p>Its audience (<code>aud</code>) is the API, not our app, and it carries the scope. That is why the API refused the ID token when we sent it there instead: <code>401 invalid_token: Audience doesn't match</code>. ID tokens are for the app; access tokens are for APIs.</p>`,
      deep: `<h4>Validating an ID token: nine real cases</h4>
<p>We passed nine tokens through the same check (signature with the JWKS key, <code>iss</code>, <code>aud</code>, <code>exp</code> with 60 seconds of leeway, then our own <code>nonce</code> comparison):</p>
<div class="tbl"><table><thead><tr><th>Token</th><th>Result</th></tr></thead><tbody><tr><td>valid token</td><td><b>accepted</b></td></tr><tr><td>payload edited (email changed), old signature kept</td><td>rejected: InvalidSignatureError: Signature verification failed</td></tr><tr><td>signed by a different key with the same kid</td><td>rejected: InvalidSignatureError: Signature verification failed</td></tr><tr><td>alg "none" (no signature at all)</td><td>rejected: InvalidAlgorithmError: The specified alg value is not allowed</td></tr><tr><td>aud is another app</td><td>rejected: InvalidAudienceError: Audience doesn't match</td></tr><tr><td>iss is another server</td><td>rejected: InvalidIssuerError: Invalid issuer</td></tr><tr><td>expired 10 minutes ago</td><td>rejected: ExpiredSignatureError: Signature has expired</td></tr><tr><td>expired 30 s ago (inside 60 s leeway)</td><td><b>accepted</b></td></tr><tr><td>nonce from a different login</td><td>rejected: nonce mismatch (our own check)</td></tr></tbody></table></div>
<p>Three lessons hide in this table. First, <b>pin the algorithm</b>. The <code>alg: none</code> token has no signature at all; it was rejected only because the code says <code>algorithms=["RS256"]</code>. Libraries that trust the token's own header have had real vulnerabilities. Second, a valid signature is not enough: a correctly signed token for <b>another app</b> or from <b>another issuer</b> must also fail. Third, <b>clock skew</b>: servers' clocks drift. With 60 s leeway a token that expired 30 s ago passed; without leeway the same token failed with <code>ExpiredSignatureError: Signature has expired</code>. Keep leeway small (30–120 s) and keep every server's clock synced with NTP (Network Time Protocol).</p>
<h4>Why PKCE exists</h4>
<p>Anything in the front channel (the browser's address bar, history, a mobile app's custom URL scheme, a proxy log) can leak. Without PKCE, whoever holds the code can redeem it. With PKCE they also need the verifier, which never left our server. The run showed it: the stolen code with a guessed verifier got <code>400 invalid_grant: PKCE verification failed</code>, and the real app redeeming the same code afterwards got <code>200 OK</code>. The current OAuth security best practice (RFC 9700) recommends PKCE for every client, including server apps that also have a client secret.</p>
<h4>Other flows you will be asked about</h4>
<div class="tbl"><table><thead><tr><th>Flow</th><th>When</th><th>Note</th></tr></thead><tbody>
<tr><td>Authorization code + PKCE</td><td>A person is logging in (web, mobile, single-page app, CLI that opens a browser)</td><td>This lesson. The default.</td></tr>
<tr><td>Client credentials</td><td>No person: a nightly job syncing tickets</td><td>The app authenticates as itself with a secret or a certificate; the token represents the app.</td></tr>
<tr><td>Device authorization</td><td>No browser on the device (a TV, a CLI on a server)</td><td>The user types a short code on their phone.</td></tr>
<tr><td>Refresh token</td><td>Renew access without logging in again</td><td>Rotate on use; revoke on logout.</td></tr>
<tr><td>Implicit, password grant</td><td>Never in new systems</td><td>RFC 9700 (the OAuth security best practice, January 2025) says the implicit grant SHOULD NOT be used and the password grant MUST NOT be used. The OAuth 2.1 draft leaves both out.</td></tr>
</tbody></table></div>
<p><b>Key rotation.</b> IdPs change signing keys. Cache the JWKS, and when a token arrives with an unknown <code>kid</code>, fetch the JWKS again once before rejecting. A hard-coded public key is an outage waiting for the next rotation.</p>`,
      prod: `<p>On a real engagement, SSO is usually the first integration and often the first blocker. You need the customer's IdP admin to register your app: the exact redirect URIs, the scopes or API permissions, which groups may use it and which claims go into the token (email, groups, employee id). Send them a one-page setup guide; it saves days.</p>
<p>The errors you will see most: <b>redirect_uri mismatch</b> (http behind a load balancer, or a trailing slash: our fake refused <code>/callback/</code> with <code>400 invalid_request: unknown client or redirect_uri</code>); <b>invalid_grant</b> (code reused or expired, verifier lost because the session cookie was dropped); <b>clock skew</b> on a VM without time sync; and APIs that accept tokens meant for someone else because they skipped the audience check.</p>
<div class="callout warn"><b>Pitfall:</b> never log full tokens. A logged access token is a working credential for its lifetime. Lesson 9 shows a debug setting that does exactly this.</div>
<div class="say"><b>Say it in an interview:</b> "OAuth is delegated authorisation; OIDC adds an ID token that says who logged in. For a web app I use the authorization code flow with PKCE: only a one-time code crosses the browser, and redeeming it needs a verifier that never left my server. I validate the ID token's signature against the JWKS with a pinned algorithm, then issuer, audience, expiry with small leeway, and nonce. ID tokens stay in the app; APIs get access tokens and check audience and scope. A nightly sync with no user uses client credentials."</div>
<p><b>Next:</b> many large customers do not use OIDC for login but SAML, and none of this handles people leaving the company. That is SCIM.</p>`,
      code: [
        { t: "The client side of the run: PKCE, state, token exchange and ID-token validation (Python, PyJWT)", lang: "Python", src: String.raw`# 1. The app makes a one-time secret (code_verifier) and sends only its SHA-256 hash (code_challenge).
verifier = secrets.token_urlsafe(48)
challenge = b64url(hashlib.sha256(verifier.encode()).digest())
state, nonce = secrets.token_urlsafe(12), secrets.token_urlsafe(12)
auth_url = AS_URL + "/authorize?" + urllib.parse.urlencode({
    "response_type": "code", "client_id": CLIENT_ID, "redirect_uri": REDIRECT,
    "scope": "openid email reports.read", "state": state, "nonce": nonce,
    "code_challenge": challenge, "code_challenge_method": "S256"})
# 2. The browser goes to auth_url; the user logs in; the IdP answers with a redirect.
r = call("GET", auth_url)
loc = dict(r["resp_headers"])["Location"]
back = dict(urllib.parse.parse_qsl(urllib.parse.urlsplit(loc).query))
assert back["state"] == state              # 3. anti-CSRF check before anything else
# 4. Back channel: our server swaps the code (+ the verifier) for tokens.
form = {"grant_type": "authorization_code", "code": back["code"], "redirect_uri": REDIRECT,
        "client_id": CLIENT_ID, "code_verifier": verifier}
tok = call("POST", AS_URL + "/token", {"Content-Type": "application/x-www-form-urlencoded"},
           urllib.parse.urlencode(form))
tokens = json.loads(tok["resp_body"])
# 5. Validate the ID token: signature (key from JWKS by kid), issuer, audience, expiry, nonce.
jwks = json.loads(call("GET", AS_URL + "/jwks")["resp_body"])
kid = jwt.get_unverified_header(tokens["id_token"])["kid"]
key = RSAAlgorithm.from_jwk(json.dumps(next(k for k in jwks["keys"] if k["kid"] == kid)))
claims = jwt.decode(tokens["id_token"], key, algorithms=["RS256"], audience=CLIENT_ID,
                    issuer=AS_URL, leeway=60)
assert claims["nonce"] == nonce
# 6. Call the API with the ACCESS token.
api = call("GET", API_URL + "/v1/scouting-reports", {"Authorization": "Bearer " + tokens["access_token"]})` },
        { t: "The fake authorization server it ran against (stdlib http.server)", lang: "Python", src: String.raw`class FakeAuthServer(Quiet):
    def do_GET(self):
        u = urllib.parse.urlsplit(self.path)
        q = dict(urllib.parse.parse_qsl(u.query))
        if u.path == "/.well-known/openid-configuration":
            return self.reply(200, {"issuer": AS_URL, "authorization_endpoint": AS_URL + "/authorize",
                                    "token_endpoint": AS_URL + "/token", "jwks_uri": AS_URL + "/jwks",
                                    "code_challenge_methods_supported": ["S256"]})
        if u.path == "/jwks":
            jwk = json.loads(RSAAlgorithm.to_jwk(KEY.public_key()))
            jwk.update(kid=KID, use="sig", alg="RS256")
            return self.reply(200, {"keys": [jwk]})
        if u.path == "/authorize":
            if q.get("client_id") != CLIENT_ID or q.get("redirect_uri") != REDIRECT:
                return self.reply(400, {"error": "invalid_request", "error_description": "unknown client or redirect_uri"})
            if q.get("code_challenge_method") != "S256" or not q.get("code_challenge"):
                return self.reply(400, {"error": "invalid_request", "error_description": "PKCE S256 required"})
            # A real IdP shows a login page and MFA here. The fake signs in one demo user.
            code = secrets.token_urlsafe(16)
            CODES[code] = {"challenge": q["code_challenge"], "nonce": q.get("nonce"), "used": False,
                           "exp": time.time() + 60, "scope": q.get("scope", "")}
            loc = REDIRECT + "?" + urllib.parse.urlencode({"code": code, "state": q["state"]})
            return self.reply(302, headers={"Location": loc})
        self.reply(404, {"error": "not_found"})

    def do_POST(self):
        f = dict(urllib.parse.parse_qsl(self.body().decode()))
        c = CODES.get(f.get("code"))
        if f.get("grant_type") != "authorization_code" or f.get("client_id") != CLIENT_ID or f.get("redirect_uri") != REDIRECT:
            return self.reply(400, {"error": "invalid_request"})
        if not c or c["exp"] < time.time():
            return self.reply(400, {"error": "invalid_grant", "error_description": "unknown or expired code"})
        if c["used"]:
            return self.reply(400, {"error": "invalid_grant", "error_description": "code already used"})
        if b64url(hashlib.sha256(f.get("code_verifier", "").encode()).digest()) != c["challenge"]:
            return self.reply(400, {"error": "invalid_grant", "error_description": "PKCE verification failed"})
        c["used"] = True
        now = int(time.time())
        user = {"sub": "u-4821", "email": "priya.n@riversidefc.example", "name": "Priya N", "groups": ["scouts"]}
        access = jwt.encode({"iss": AS_URL, "sub": user["sub"], "aud": "scouting-api", "scope": "reports.read",
                             "client_id": CLIENT_ID, "iat": now, "exp": now + 600}, KEY, "RS256", headers={"kid": KID})
        idt = jwt.encode({"iss": AS_URL, "aud": CLIENT_ID, "iat": now, "exp": now + 300, "nonce": c["nonce"], **user},
                         KEY, "RS256", headers={"kid": KID})
        self.reply(200, {"access_token": access, "token_type": "Bearer", "expires_in": 600,
                         "id_token": idt, "scope": c["scope"]}, headers={"Cache-Control": "no-store"})` }
      ],
      quiz: [
        { q: "An attacker copies the authorization code from a user's browser history and sends it to the token endpoint. With PKCE, what happens?", o: ["It works, because the code is valid for a minute", "It fails, because redeeming the code also needs the code_verifier, which never went through the browser", "It fails, because codes are encrypted", "It works unless the user logs out first"], a: 1, why: "The IdP hashes the submitted verifier and compares it with the challenge from the authorize request. In the run the stolen code got 'PKCE verification failed'. Codes are not encrypted, and logging out does not matter." },
        { q: "Your API receives a correctly signed ID token from the club's IdP as a bearer token. What should it do?", o: ["Accept it: the signature is valid", "Reject it: its audience is the client app, not the API", "Accept it if the email is from the club's domain", "Convert it to an access token"], a: 1, why: "Signature proves who issued it, not who it is for. The API checks aud; in the run it returned 401 'Audience doesn't match'. ID tokens are for the app; access tokens are for APIs." },
        { q: "A nightly job copies ticket data from the customer's system with no person present. Which flow fits?", o: ["Authorization code + PKCE", "Client credentials", "Implicit", "Device authorization"], a: 1, why: "Client credentials is machine to machine: the app authenticates as itself. The code flow needs a user in a browser; implicit is deprecated; device flow still needs a person." }
      ]
    },
    {
      t: "SAML single sign-on and SCIM provisioning",
      zero: `<p>In the last lesson Priya logged in through the club's identity provider. That answers "who is this?" at the moment she signs in. It does not answer "does she still work here?". If she leaves the club in March, her session and any API key she created keep working until someone remembers to delete them.</p>
<p><b>SCIM</b> (System for Cross-domain Identity Management) fixes this. It is a standard REST API that <i>our</i> app exposes and the customer's IdP calls: create this user, change this one, deactivate that one. We built a minimal SCIM endpoint and called it the way Entra ID or Okta would. The IdP creates Priya:</p>
<pre class="snip">POST /scim/v2/Users HTTP/1.1
Host: 127.0.0.1:18711
Authorization: Bearer scim-demo-token-not-real
Content-Type: application/scim+json

{
 "schemas": [
  "urn:ietf:params:scim:schemas:core:2.0:User"
 ],
 "userName": "priya.n@riversidefc.example",
 "externalId": "entra-7f3e91",
 "name": {
  "givenName": "Priya",
  "familyName": "N"
 },
 "active": true
}

HTTP/1.1 201 Created
Location: http://127.0.0.1:18711/scim/v2/Users/1
Content-Type: application/scim+json

{
 "schemas": [
  "urn:ietf:params:scim:schemas:core:2.0:User"
 ],
 "id": "1",
 "externalId": "entra-7f3e91",
 "userName": "priya.n@riversidefc.example",
 "name": {
  "givenName": "Priya",
  "familyName": "N"
 },
 "active": true,
 "groups": [],
 "meta": {
  "resourceType": "User",
  "location": "http://127.0.0.1:18711/scim/v2/Users/1"
 }
}</pre>
<p>Then the story of her leaving, as the real responses came back:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Request</th><th>Response</th></tr></thead><tbody><tr><td>Priya logs in through SSO; our app issues a session and an API key</td><td><code>POST /login</code></td><td><b>200</b> session + api_key issued</td></tr><tr><td>Her API key calls our app</td><td><code>GET /me</code></td><td><b>200</b> userName: priya.n@riversidefc.example</td></tr><tr><td>She leaves: the IdP sends PATCH active=false</td><td><code>PATCH /scim/v2/Users/1</code></td><td><b>200</b> active: false</td></tr><tr><td>The same API key, one request later</td><td><code>GET /me</code></td><td><b>401</b> session or key revoked</td></tr><tr><td>Her existing browser session</td><td><code>GET /me</code></td><td><b>401</b> session or key revoked</td></tr><tr><td>She tries to log in again</td><td><code>POST /login</code></td><td><b>403</b> user not provisioned or deactivated</td></tr></tbody></table></div>
<p>One <code>PATCH</code> from the IdP, and both her browser session and her API key stopped working within the same request. That is what enterprise IT teams mean by "deprovisioning".</p>
<p>The other half of this lesson is <b>SAML 2.0</b> (Security Assertion Markup Language), an XML-based login standard from 2005 that does the same job as OIDC. Many banks, governments and older corporates still use it, so you will hear "we only support SAML".</p>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="SCIM provisioning run: the IdP creates Priya, she logs in, the IdP deactivates her and every credential stops working"><g data-s="1"><rect class="n-ai" x="15" y="6" width="170" height="40" rx="10"/><use href="#i-db" x="25" y="12" width="28" height="28" class="ico-ai"/><text class="t-l" x="114" y="32" text-anchor="middle">Club IdP</text><rect class="n" x="285" y="6" width="150" height="40" rx="10"/><use href="#i-gear" x="295" y="12" width="28" height="28" class="ico"/><text class="t-l" x="374" y="32" text-anchor="middle">Our app</text><rect class="n" x="535" y="6" width="170" height="40" rx="10"/><use href="#i-person" x="545" y="12" width="28" height="28" class="ico"/><text class="t-l" x="634" y="32" text-anchor="middle">Priya</text><path class="ln" d="M 100 46 L 100 470"/><path class="ln" d="M 360 46 L 360 470"/><path class="ln" d="M 620 46 L 620 470"/><path class="ar" d="M 100 86 L 356 86"/><text class="t-m" x="230" y="64" text-anchor="middle">POST /scim/v2/Users</text><text class="t-m" x="230" y="78" text-anchor="middle">externalId entra-7f3e91</text><rect class="n-ok" x="20" y="92" width="140.6" height="22" rx="6"/><text class="t-m" x="30" y="107">201 Created · id 1</text></g><g data-s="2"><path class="ar" d="M 620 138 L 364 138"/><text class="t-m" x="490" y="130" text-anchor="middle">POST /login (SSO)</text><rect class="n-ok" x="549.3" y="144" width="160.7" height="22" rx="6"/><text class="t-m" x="700" y="159" text-anchor="end">200 session + api_key</text><path class="ar" d="M 620 190 L 364 190"/><text class="t-m" x="490" y="182" text-anchor="middle">GET /me with API key</text><rect class="n-ok" x="482.3" y="196" width="227.7" height="22" rx="6"/><text class="t-m" x="700" y="211" text-anchor="end">200 priya.n@riversidefc.example</text></g><g data-s="3"><path class="ar" d="M 100 242 L 356 242"/><text class="t-m" x="230" y="220" text-anchor="middle">PATCH /scim/v2/Users/1</text><text class="t-m" x="230" y="234" text-anchor="middle">replace active → false</text><rect class="n-ai" x="20" y="248" width="133.9" height="22" rx="6"/><text class="t-m" x="30" y="263">200 active: false</text></g><g data-s="4"><path class="ar" d="M 620 294 L 364 294"/><text class="t-m" x="490" y="286" text-anchor="middle">GET /me with API key</text><rect class="n-warn" x="515.8" y="300" width="194.2" height="22" rx="6"/><text class="t-m" x="700" y="315" text-anchor="end">401 session or key revoked</text><path class="ar" d="M 620 346 L 364 346"/><text class="t-m" x="490" y="338" text-anchor="middle">GET /me with session</text><rect class="n-warn" x="515.8" y="352" width="194.2" height="22" rx="6"/><text class="t-m" x="700" y="367" text-anchor="end">401 session or key revoked</text></g><g data-s="5"><path class="ar" d="M 620 398 L 364 398"/><text class="t-m" x="490" y="390" text-anchor="middle">POST /login</text><rect class="n-warn" x="428.7" y="404" width="281.3" height="22" rx="6"/><text class="t-m" x="700" y="419" text-anchor="end">403 user not provisioned or deactivated</text></g><g data-s="6"><path class="ar" d="M 100 448 L 356 448"/><text class="t-m" x="230" y="440" text-anchor="middle">POST /scim/v2/Users again</text><rect class="n-warn" x="20" y="454" width="187.5" height="22" rx="6"/><text class="t-m" x="30" y="469">409 Conflict · uniqueness</text></g></svg>`, steps: ["The club's identity provider (IdP) calls our app's SCIM endpoint to create Priya, sending its own ID for her, externalId entra-7f3e91. Our app answers 201 Created with id 1.", "Priya logs in through SSO and our app issues a browser session and an API key (200). Her API key works: GET /me returns 200 with her userName.", "Priya leaves the club. The IdP sends one PATCH to /scim/v2/Users/1 that replaces active with false, and our app answers 200 active: false. Our app must now block her and revoke her sessions and keys.", "One request later, the same API key gets 401 session or key revoked, and so does her existing browser session.", "When she tries to log in again, she gets 403 user not provisioned or deactivated. One PATCH from the IdP switched off every way in: that is deprovisioning.", "A rule IdPs depend on: a second create for the same person must get 409 Conflict with scimType uniqueness, so the IdP knows to look her up instead of creating her twice."], cap: "The real SCIM run: the IdP creates and later deactivates Priya through our app's /scim/v2/Users endpoint, and every credential she had stops working on the next request." },
      how: `<h4>How SCIM is wired</h4>
<p>Our app exposes <code>/scim/v2/Users</code> (and <code>/scim/v2/Groups</code>). The customer's admin pastes our SCIM base URL and a bearer token into their IdP. From then on the IdP pushes changes. Everything is JSON with fixed schema names (RFC 7643 for the data, RFC 7644 for the protocol).</p>
<div class="tbl"><table><thead><tr><th>Event in the club's IdP</th><th>SCIM call to our app</th><th>What our app must do</th></tr></thead><tbody>
<tr><td>Priya is assigned to the app</td><td><code>POST /Users</code></td><td>Create her, store the IdP's <code>externalId</code></td></tr>
<tr><td>Her department changes</td><td><code>PATCH /Users/{id}</code></td><td>Update attributes</td></tr>
<tr><td>She leaves</td><td><code>PATCH /Users/{id}</code> with <code>active: false</code> (some IdPs send <code>DELETE</code>)</td><td>Block login <b>and</b> revoke sessions and API keys</td></tr>
<tr><td>She joins the "Analysts" group</td><td><code>PATCH /Groups/{id}</code></td><td>Change her permissions</td></tr>
<tr><td>The IdP checks before creating</td><td><code>GET /Users?filter=userName eq "…"</code></td><td>Return a list, empty if not found</td></tr>
</tbody></table></div>
<p>Three real responses from our run show the rules IdPs depend on. A second create for the same person must say <b>409 Conflict</b> with the SCIM error type <code>uniqueness</code>, so the IdP knows to look the user up instead:</p>
<pre class="snip">HTTP/1.1 409 Conflict
{
 "schemas": [
  "urn:ietf:params:scim:api:messages:2.0:Error"
 ],
 "status": "409",
 "detail": "userName already exists",
 "scimType": "uniqueness"
}</pre>
<p>The filter query returns a <code>ListResponse</code> with <code>totalResults: 1</code>. A wrong bearer token gets <b>401</b>. The deactivation PATCH used this body:</p>
<pre class="snip">PATCH /scim/v2/Users/1
{
 "schemas": [
  "urn:ietf:params:scim:api:messages:2.0:PatchOp"
 ],
 "Operations": [
  {
   "op": "replace",
   "path": "active",
   "value": false
  }
 ]
}</pre>
<h4>Just-in-time provisioning: the cheaper alternative</h4>
<p><b>JIT provisioning</b> creates the user the first time they log in, from the attributes in the login token. It handles joiners with no SCIM at all. It does not handle leavers: a removed user simply stops logging in, but their API keys and long sessions survive. That gap is why security teams ask for SCIM.</p>`,
      deep: `<h4>SAML login, step by step</h4>
<p>The two sides are the <b>Identity Provider</b> (the club's IdP) and the <b>Service Provider</b> (SP, our app). They exchange <b>metadata</b> once: an XML file with each side's ID, URLs and signing certificate. In the common SP-initiated login, our app builds an <b>AuthnRequest</b> and sends the browser to the IdP with it. This is the real one our script built (426 characters):</p>
<pre class="snip">&lt;samlp:AuthnRequest xmlns:samlp="urn:oasis:names:tc:SAML:2.0:protocol"
    xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
    ID="_0e88b80e7459aed590fe0f18146add2e"
    Version="2.0"
    IssueInstant="2026-12-22T10:00:00Z"
    Destination="https://login.riversidefc.example/saml/sso"
    AssertionConsumerServiceURL="https://scout.vendor.example/saml/acs"&gt;
&lt;saml:Issuer&gt;https://scout.vendor.example/saml/metadata&lt;/saml:Issuer&gt;
&lt;/samlp:AuthnRequest&gt;</pre>
<p>The <b>HTTP-Redirect binding</b> squeezes it into a URL: raw DEFLATE compression (426 → 251 bytes), then base64, then URL-encoding. The resulting URL was 433 characters, and decompressing it gave back the identical XML (<code>identical: True</code>).</p>
<p>After login, the IdP returns an HTML page with a hidden form that auto-posts a base64 <code>SAMLResponse</code> to our <b>Assertion Consumer Service (ACS)</b> URL. Inside is an <b>assertion</b>: the user (<code>NameID</code>), attributes such as groups, conditions (valid time window, intended audience), and an XML digital signature made with the IdP's private key.</p>
<div class="callout"><b>What we did not run:</b> we did not generate a signed assertion. Producing a correct XML signature needs an XML-signature library (such as xmlsec), which is not installed here, and we will not show invented signature values. Use a maintained SAML library on both the IdP test side and your SP.</div>
<h4>What the SP must check (where real vulnerabilities live)</h4>
<ul>
<li><b>Signature</b> against the certificate from the metadata you configured, never one embedded in the message.</li>
<li><b>The signed element is the one you read.</b> In an <i>XML signature wrapping</i> attack, an unsigned second assertion is inserted; naive code verifies one element and reads another.</li>
<li><b>Audience</b> equals your SP entity ID; <b>Destination</b> equals your ACS URL; <b>NotBefore/NotOnOrAfter</b> with small skew; <b>InResponseTo</b> equals the ID you sent (<code>_0e88b80e7459aed590fe0f18146add2e</code> in our run); assertion ID never seen before.</li>
<li><b>XML parser hardened</b>: no external entities or DTDs (XXE attacks).</li>
</ul>
<div class="tbl"><table><thead><tr><th></th><th>SAML 2.0</th><th>OIDC</th></tr></thead><tbody>
<tr><td>Format</td><td>XML assertion, XML signature</td><td>JSON, JWT</td></tr>
<tr><td>Delivery</td><td>Browser redirect and auto-posted form</td><td>Redirect plus server-to-server token call</td></tr>
<tr><td>Tokens for APIs</td><td>No, login only</td><td>Yes (OAuth underneath)</td></tr>
<tr><td>Mobile and single-page apps</td><td>Awkward</td><td>Natural fit</td></tr>
</tbody></table></div>
<p><b>Certificate rollover</b> is the classic SAML outage: the IdP rotates its signing certificate and every login fails at once. Accept two certificates during rotation and alert on the expiry date in the metadata.</p>`,
      prod: `<p>In week one, ask: Which IdP? SAML or OIDC? Do you need SCIM? Which groups map to which roles in our app? Send your SP metadata (entity ID, ACS URL, certificate) and a group-to-role table. Test with three users: a normal user, an admin, and a user who must be refused.</p>
<p><b>Debugging SAML</b>: capture the base64 <code>SAMLResponse</code> in the browser's network tab, decode it, and compare audience, recipient, time window and attribute names. Most failures are a mismatched entity ID, clock skew, the wrong NameID format, or an attribute named <code>http://schemas.xmlsoap.org/…/emailaddress</code> when you expected <code>email</code>.</p>
<p><b>For AI apps</b>: group membership from SCIM or token claims decides which documents a user's questions may retrieve (see AI Module 4, lesson 11: filters and permissions). A deactivated user must also lose access to cached answers.</p>
<div class="say"><b>Say it in an interview:</b> "SSO controls login; SCIM controls the account's life. I'd expose SCIM Users and Groups, return 409 uniqueness on duplicates so the IdP can link instead, and on active=false revoke sessions and API keys immediately, not at next login. If they only support SAML, I use a hardened library and check signature against the configured certificate, audience, recipient, time window and InResponseTo, because signature wrapping and XXE are the classic holes."</div>
<p><b>Next:</b> SCIM is just an HTTP API with strict rules about status codes. The next lesson makes every common status code happen for real.</p>`,
      code: [
        { t: "The SCIM endpoint used in the run (create, filter, deactivate with revocation)", lang: "Python", src: String.raw`class App(Quiet):
    def auth_ok(self):
        return self.headers.get("Authorization") == "Bearer " + SCIM_TOKEN

    def do_POST(self):
        if self.path == "/scim/v2/Users":
            if not self.auth_ok():
                return self.reply(401, err(401, "bad SCIM token"), ctype="application/scim+json")
            u = json.loads(self.body())
            if any(x["userName"].lower() == u["userName"].lower() for x in USERS.values()):
                return self.reply(409, err(409, "userName already exists", "uniqueness"), ctype="application/scim+json")
            uid = str(len(USERS) + 1)
            USERS[uid] = {"schemas": [CORE], "id": uid, "externalId": u.get("externalId"),
                          "userName": u["userName"], "name": u.get("name"), "active": u.get("active", True),
                          "groups": [], "meta": {"resourceType": "User", "location": APP + "/scim/v2/Users/" + uid}}
            return self.reply(201, USERS[uid], {"Location": USERS[uid]["meta"]["location"]}, "application/scim+json")
        if self.path == "/login":                  # stands in for "SSO succeeded for this user"
            name = json.loads(self.body())["userName"]
            u = next((x for x in USERS.values() if x["userName"] == name), None)
            if not u or not u["active"]:
                return self.reply(403, {"error": "user not provisioned or deactivated"})
            sid, key = secrets.token_hex(8), "ak_" + secrets.token_hex(8)
            SESSIONS[sid], API_KEYS[key] = u["id"], u["id"]
            return self.reply(200, {"session": sid, "api_key": key})
        self.reply(404, err(404, "no such endpoint"))

    def do_GET(self):
        p = urllib.parse.urlsplit(self.path)
        if p.path == "/me":                         # uses a session cookie or an API key
            sid = self.headers.get("Authorization", "")[7:]
            uid = SESSIONS.get(sid) or API_KEYS.get(sid)
            if not uid or not USERS[uid]["active"]:
                return self.reply(401, {"error": "session or key revoked"})
            return self.reply(200, {"userName": USERS[uid]["userName"]})
        if not self.auth_ok():
            return self.reply(401, err(401, "bad SCIM token"), ctype="application/scim+json")
        if p.path == "/scim/v2/Users":              # filter=userName eq "x"
            f = dict(urllib.parse.parse_qsl(p.query)).get("filter", "")
            want = f.split(" eq ")[1].strip('"') if " eq " in f else None
            hits = [u for u in USERS.values() if want is None or u["userName"].lower() == want.lower()]
            return self.reply(200, {"schemas": ["urn:ietf:params:scim:api:messages:2.0:ListResponse"],
                                    "totalResults": len(hits), "startIndex": 1, "itemsPerPage": len(hits),
                                    "Resources": hits}, ctype="application/scim+json")
        self.reply(404, err(404, "no such user"), ctype="application/scim+json")

    def do_PATCH(self):
        if not self.auth_ok():
            return self.reply(401, err(401, "bad SCIM token"), ctype="application/scim+json")
        uid = self.path.rsplit("/", 1)[-1]
        if uid not in USERS:
            return self.reply(404, err(404, "no such user"), ctype="application/scim+json")
        for op in json.loads(self.body())["Operations"]:
            if op["op"].lower() == "replace" and op.get("path") == "active":
                USERS[uid]["active"] = bool(op["value"])
        if not USERS[uid]["active"]:                # deprovisioning: kill sessions AND API keys now
            for store in (SESSIONS, API_KEYS):
                for k in [k for k, v in store.items() if v == uid]:
                    del store[k]
        self.reply(200, USERS[uid], ctype="application/scim+json")` },
        { t: "Building the SAML AuthnRequest and its HTTP-Redirect encoding", lang: "Python", src: String.raw`# SAML: the SP-initiated AuthnRequest our app sends, and the HTTP-Redirect binding encoding
# (raw DEFLATE, then base64, then URL-encode). This part is unsigned by design in this binding demo.
req_id = "_" + secrets.token_hex(16)
authn = ('<samlp:AuthnRequest xmlns:samlp="urn:oasis:names:tc:SAML:2.0:protocol" '
         'xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion" ID="' + req_id + '" Version="2.0" '
         'IssueInstant="2026-12-22T10:00:00Z" Destination="https://login.riversidefc.example/saml/sso" '
         'AssertionConsumerServiceURL="https://scout.vendor.example/saml/acs">'
         '<saml:Issuer>https://scout.vendor.example/saml/metadata</saml:Issuer></samlp:AuthnRequest>')
deflated = zlib.compress(authn.encode())[2:-4]          # strip zlib header/checksum = raw DEFLATE
saml_request = base64.b64encode(deflated).decode()
redirect = "https://login.riversidefc.example/saml/sso?" + urllib.parse.urlencode(
    {"SAMLRequest": saml_request, "RelayState": "/reports"})
decoded = zlib.decompress(base64.b64decode(saml_request), -15).decode()   # what the IdP does` }
      ],
      quiz: [
        { q: "The club has SSO working with your app. Why does its security team still ask for SCIM?", o: ["SCIM makes login faster", "SSO does not remove leavers' accounts, sessions or API keys; SCIM lets the IdP deactivate them in your app", "SCIM replaces MFA", "SAML cannot carry an email address"], a: 1, why: "In the run, a single SCIM PATCH active=false made the existing API key and session return 401. SSO alone only stops new logins." },
        { q: "The IdP sends POST /scim/v2/Users for a user who already exists. What should your app return?", o: ["200 with the existing user", "409 with scimType 'uniqueness'", "500", "201 and create a second copy"], a: 1, why: "409 uniqueness tells the IdP to search and link the existing user instead of creating duplicates." },
        { q: "What is an XML signature wrapping attack?", o: ["Encrypting an assertion twice", "Inserting an unsigned assertion so naive code verifies one element but reads attributes from another", "Replaying an expired assertion", "Changing the ACS URL in metadata"], a: 1, why: "The signature is genuinely valid for the original element; the bug is reading data from a different, attacker-supplied element. Hardened libraries return only the verified node." }
      ]
    },
    {
      t: "API fundamentals for customer integrations: requests, responses and status codes",
      zero: `<p>The SCIM endpoint in the last lesson answered 201, 409 and 401, and the IdP's code reacted to each number automatically. That is the whole point of status codes: they let the other side's code decide, without a human, whether to retry, fix its request or raise an alert.</p>
<p>We built a small match-events API for Riverside behind a gateway (a proxy in front of several services), then sent it one request for each situation. Every row is a real response:</p>
<div class="tbl"><table><thead><tr><th>Situation</th><th>Request</th><th>Status</th><th>What it means</th><th>Retry?</th><th>Who fixes it</th></tr></thead><tbody><tr><td>valid event</td><td><code>POST …/events</code></td><td><b>201</b> Created</td><td>Created; <code>Location</code> header points at the new event</td><td>-</td><td>-</td></tr><tr><td>same key, same body (client retried)</td><td><code>POST …/events</code></td><td><b>201</b> Created</td><td>Stored response replayed (<code>Idempotent-Replayed: true</code>), no duplicate</td><td>-</td><td>-</td></tr><tr><td>no token</td><td><code>POST …/events</code></td><td><b>401</b> Unauthorized</td><td>Not authenticated</td><td>No: get a token</td><td>Caller</td></tr><tr><td>read-only token</td><td><code>POST …/events</code></td><td><b>403</b> Forbidden</td><td>Authenticated, but scope events:write missing</td><td>No</td><td>Caller's admin</td></tr><tr><td>unknown match</td><td><code>POST /v1/matches/rfc-2026-999/events</code></td><td><b>404</b> Not Found</td><td>No such match for this club</td><td>No</td><td>Caller</td></tr><tr><td>broken JSON</td><td><code>POST …/events</code></td><td><b>400</b> Bad Request</td><td>Body cannot be parsed</td><td>No</td><td>Caller</td></tr><tr><td>valid JSON, impossible values</td><td><code>POST …/events</code></td><td><b>422</b> Unprocessable Entity</td><td>Parsed, but type and minute invalid (both listed)</td><td>No</td><td>Caller</td></tr><tr><td>same key, different body</td><td><code>POST …/events</code></td><td><b>409</b> Conflict</td><td>Idempotency key reused with a different body</td><td>No</td><td>Caller</td></tr><tr><td>penalty without taker (server bug)</td><td><code>POST …/events</code></td><td><b>500</b> Internal Server Error</td><td>Unhandled case in our code; body has only a request ID</td><td>Maybe; it will fail again</td><td>Us</td></tr><tr><td>reports service down</td><td><code>GET /v1/reports/weekly</code></td><td><b>502</b> Bad Gateway</td><td>Gateway could not connect to the reports service</td><td>Yes, with backoff</td><td>Us (ops)</td></tr><tr><td>exports queue full</td><td><code>GET /v1/exports/season</code></td><td><b>503</b> Service Unavailable</td><td>Exports service overloaded, <code>Retry-After: 30</code></td><td>Yes, after 30 s</td><td>Us</td></tr><tr><td>stats too slow</td><td><code>GET /v1/stats/possession</code></td><td><b>504</b> Gateway Timeout</td><td>Gateway gave up after its 1.0 s upstream timeout</td><td>Yes, carefully</td><td>Us</td></tr><tr><td>22 GETs in a burst</td><td><code>GET …/events (×22)</code></td><td><b>429</b> Too Many Requests</td><td>Over 20 requests per 60 s for this token; <code>Retry-After: 60</code></td><td>Yes, after Retry-After</td><td>Caller</td></tr></tbody></table></div>
<p>The 504 took 1002 ms because the gateway waited 1 second for the slow stats service before giving up; everything else answered in a few milliseconds. In the burst, requests 1–20 got 200 and requests 21–22 got 429.</p>
<div class="callout key"><b>The idea in one line:</b> 4xx means "the request is wrong, retrying the same request will not help" (except 429, which means "too many, wait"); 5xx means "the server side failed", and 502/503/504 also tell you <i>which</i> server.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 456" role="img" aria-label="One gateway, five services: which component produced each status code in the run, and the order of the checks inside the events API"><g data-s="1"><use href="#i-gear" x="30" y="170" width="44" height="44" class="ico"/><text class="t-l" x="52" y="236" text-anchor="middle">Client</text><text class="t-n" x="52" y="254" text-anchor="middle">test script</text><path class="ar" d="M 84 192 L 126 192"/><rect class="n-fde" x="130" y="150" width="160" height="100" rx="10"/><text class="t-l" x="210" y="176" text-anchor="middle">Gateway</text><text class="t-n" x="210" y="194" text-anchor="middle">:18721</text><text class="t-s" x="210" y="216" text-anchor="middle">20 req / 60 s per token</text><text class="t-s" x="210" y="232" text-anchor="middle">upstream timeout 1.0 s</text><path class="ar" d="M 290 180 L 376 112"/><rect class="n-ok" x="380" y="12" width="330" height="196" rx="10"/><text class="t-l" x="392" y="36">Events API :18722</text><text class="t-b" x="392" y="192">7 Do the work</text><text class="t-s" x="540" y="192">created / our bug</text><text class="t-n" x="702" y="192" text-anchor="end">201/500</text></g><g data-s="2"><text class="t-b" x="392" y="60">1 Who are you?</text><text class="t-s" x="540" y="60">no token</text><text class="t-n" x="702" y="60" text-anchor="end">401</text><text class="t-b" x="392" y="82">2 May you do this?</text><text class="t-s" x="540" y="82">read-only token</text><text class="t-n" x="702" y="82" text-anchor="end">403</text></g><g data-s="3"><text class="t-b" x="392" y="104">3 Does it exist?</text><text class="t-s" x="540" y="104">match rfc-2026-999</text><text class="t-n" x="702" y="104" text-anchor="end">404</text><text class="t-b" x="392" y="126">4 Can I parse it?</text><text class="t-s" x="540" y="126">broken JSON</text><text class="t-n" x="702" y="126" text-anchor="end">400</text><text class="t-b" x="392" y="148">5 Does it make sense?</text><text class="t-s" x="540" y="148">type goall, minute 190</text><text class="t-n" x="702" y="148" text-anchor="end">422</text></g><g data-s="4"><text class="t-b" x="392" y="170">6 Does it conflict?</text><text class="t-s" x="540" y="170">key k-001, new body</text><text class="t-n" x="702" y="170" text-anchor="end">409</text></g><g data-s="5"><path class="ar" d="M 290 200 L 376 243"/><rect class="n-warn" x="380" y="222" width="330" height="44" rx="10"/><text class="t-b" x="392" y="241">Reports :18723, not running</text><text class="t-m" x="392" y="258">connection refused</text><text class="t-n" x="702" y="241" text-anchor="end">502</text></g><g data-s="6"><path class="ar" d="M 290 200 L 376 299"/><rect class="n-warn" x="380" y="278" width="330" height="44" rx="10"/><text class="t-b" x="392" y="297">Stats :18724, answers at 2.5 s</text><text class="t-m" x="392" y="314">gateway gives up at 1.0 s: 1002 ms</text><text class="t-n" x="702" y="297" text-anchor="end">504</text></g><g data-s="7"><path class="ar" d="M 290 200 L 376 355"/><rect class="n-fde" x="380" y="334" width="330" height="44" rx="10"/><text class="t-b" x="392" y="353">Exports :18725, queue full</text><text class="t-m" x="392" y="370">Retry-After: 30, passed through</text><text class="t-n" x="702" y="353" text-anchor="end">503</text></g><g data-s="8"><path class="ar-w" d="M 210 250 L 210 292"/><rect class="n-warn" x="20" y="296" width="310" height="76" rx="10"/><text class="t-b" x="32" y="318">22 GETs in a burst, one token</text><text class="t-m" x="32" y="340">requests 1–20 → 200</text><text class="t-m" x="32" y="358">requests 21–22 → 429, Retry-After: 60</text><text class="t-n" x="318" y="318" text-anchor="end">429</text><rect class="n" x="20" y="392" width="310" height="52" rx="10"/><text class="t-b" x="32" y="414">4xx: the request is wrong</text><text class="t-s" x="32" y="432">retrying will not help (429: wait)</text><rect class="n" x="380" y="392" width="330" height="52" rx="10"/><text class="t-b" x="392" y="414">5xx: the server side failed</text><text class="t-s" x="392" y="432">502 / 503 / 504 also say which server</text></g></svg>`, steps: ["Our test client sends requests through a gateway (a proxy in front of several services) on port 18721. A valid event goes on to the events API on 18722 and comes back 201 Created, with a Location header pointing at the new event. That is row 7, the last check: do the work, 201 if it succeeds, 500 if our own code crashes.", "Inside the events API the checks run in a fixed order. First: who are you? No token gives 401. Then: may you do this? A read-only token without the events:write scope gives 403.", "Next: does it exist for you? Unknown match rfc-2026-999 gives 404. Can I parse it? Broken JSON gives 400. Does it make sense? Type goall and minute 190 parse fine but are impossible, so 422 lists both fields.", "Does it conflict? Reusing Idempotency-Key k-001 with the same body replays the stored 201; with a different body it is a client bug and gets 409. An unhandled case in our own code (penalty without taker) gives 500.", "Now the failures behind the gateway. The reports service is not running, so the gateway cannot connect and produces 502 Bad Gateway itself.", "The stats service answers only after 2.5 s. The gateway's upstream timeout is 1.0 s, so it gives up and produces 504 Gateway Timeout; that request took 1002 ms.", "The exports service is up but its queue is full. It answers 503 Service Unavailable with Retry-After: 30, and the gateway passes that on unchanged.", "The gateway also enforces 20 requests per 60 s per token: in a burst of 22 GETs, requests 1–20 got 200 and 21–22 got 429 with Retry-After: 60. The rule of thumb: 4xx means the request is wrong, 5xx means the server side failed."], cap: "The real run's topology: the events API produced 201 400 401 403 404 409 422 500 in a fixed order of checks; the gateway produced 429, 502 and 504 itself; 503 came from the exports service and was passed through." },
      how: `<h4>Anatomy of one exchange</h4>
<p>An HTTP request is a request line (method, path, version), headers, a blank line and an optional body. The response is a status line, headers and a body. This is the real 422 from the table:</p>
<pre class="snip">POST /v1/matches/rfc-2026-114/events HTTP/1.1
Host: 127.0.0.1:18721
Authorization: Bearer tok_ops_demo
Content-Type: application/json

{
 "type": "goall",
 "minute": 190,
 "player": "A. Okafor"
}

HTTP/1.1 422 Unprocessable Entity
X-Request-Id: req_e5c985a648
Content-Type: application/problem+json

{
 "type": "https://api.vendor.example/problems/unprocessable-content",
 "title": "Unprocessable Content",
 "status": 422,
 "detail": "event failed validation",
 "errors": [
  {
   "field": "type",
   "error": "must be one of card, goal, penalty, sub"
  },
  {
   "field": "minute",
   "error": "must be an integer 0-130"
  }
 ]
}</pre>
<p>The body follows <b>Problem Details</b> (RFC 9457): a standard JSON error shape with <code>type</code>, <code>title</code>, <code>status</code>, <code>detail</code> and any extra fields, here a list of field errors. Clients can parse every error the same way. The status line says "Unprocessable Entity" because Python's standard library still uses the old reason phrase; the current HTTP standard (RFC 9110) calls 422 "Unprocessable Content". Code should only ever read the number.</p>
<h4>The checks run in a fixed order</h4>
<ol>
<li><b>Who are you?</b> No valid token → 401, with a <code>WWW-Authenticate</code> header saying how to authenticate.</li>
<li><b>May you do this?</b> Valid token, missing scope → 403.</li>
<li><b>Does it exist for you?</b> Unknown match, <i>or a match that belongs to another club</i> → 404.</li>
<li><b>Can I parse it?</b> Broken JSON → 400.</li>
<li><b>Does it make sense?</b> Valid JSON with impossible values → 422, listing every bad field at once.</li>
<li><b>Does it conflict?</b> Reused idempotency key with a different body → 409.</li>
<li><b>Do the work.</b> Success → 201 with a <code>Location</code> header; an unexpected exception → 500.</li>
</ol>
<p>The order matters. Checking existence before authentication would tell an anonymous caller which match IDs are real. Returning 404 rather than 403 for another club's match hides that it exists.</p>
<h4>Idempotency keys</h4>
<p>The first two rows used the same <code>Idempotency-Key: k-001</code> and the same body. The second got the stored 201 back with <code>Idempotent-Replayed: true</code> and no second event was created. A client whose connection dropped can safely retry. The same key with a different body is a client bug, so it gets 409.</p>`,
      deep: `<h4>The pairs interviewers ask about</h4>
<p><b>400 vs 422.</b> 400: I cannot read your request (not JSON, wrong content type, missing required header). 422: I read it, and the content is invalid ("minute must be 0–130"). Many APIs use 400 for both; what matters is consistency and a body that names the field.</p>
<p><b>401 vs 403.</b> 401 means "not authenticated": no token, expired, bad signature. The client should get a new token. 403 means "authenticated, not allowed": a new token for the same identity will not help. Mixing them sends clients into refresh loops.</p>
<p><b>409 vs 412.</b> 409 is a conflict with the current state (duplicate, reused key). 412 Precondition Failed is the specific answer when the client sent <code>If-Match: "etag"</code> and the resource changed since: optimistic locking.</p>
<p><b>500 vs 502 vs 503 vs 504.</b> Who generated the response matters most when you debug at a customer:</p>
<ul>
<li><b>500</b> came from our events API: the penalty event without a <code>taker</code> hit a code path that assumed it. The body gave only a request ID; the server log had the detail: <code>ERROR request_id=req_cc6487376f path=/v1/matches/rfc-2026-114/events KeyError 'taker' in event labeller</code>. Never put stack traces in responses.</li>
<li><b>502</b> came from the gateway: the reports service refused the connection.</li>
<li><b>503</b> came from the exports service itself and carried <code>Retry-After: 30</code>.</li>
<li><b>504</b> came from the gateway after its 1.0 s upstream timeout, although the stats service would have answered at 2.5 s. Raising the timeout is only right if the slowness is expected.</li>
</ul>
<p>The gateway adds an <code>X-Request-Id</code> to every response (for example <code>req_f6f4210727</code>). When a customer reports an error, that ID finds the exact log line on both sides.</p>
<p><b>Methods and retries.</b> GET, PUT and DELETE are <i>idempotent</i> by definition: doing them twice has the same effect as once. POST is not, which is why it needs an idempotency key before anyone retries it. The retry rules themselves (which codes, backoff with jitter, Retry-After) are taught in AI Module 2, lesson 7; HTTP versions and connection-level details are in Core 4, lesson 2.</p>`,
      prod: `<ul>
<li><b>Write the status codes into the integration contract</b> you agree with the customer (lesson 11), with one example body each.</li>
<li><b>Monitor by class and by client.</b> A jump in 4xx from one customer is almost always their deployment or your breaking change; a jump in 5xx is yours.</li>
<li><b>Alert on 401 spikes separately.</b> They usually mean a rotated secret or an expired certificate, and retries never fix them.</li>
<li><b>Return all validation errors at once</b> (the 422 above listed two), so integrators fix them in one round.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I check in a fixed order: authenticate (401), authorise (403), existence scoped to the tenant (404, which also hides other tenants' data), syntax (400), semantics (422 with every field error), conflicts (409, or 412 with If-Match), then do the work. Errors use Problem Details with a request ID. 429 carries Retry-After. For 5xx I care who produced it: 502 and 504 come from the gateway, 503 means retry later, 500 is my bug."</div>
<p><b>Next:</b> so far we were the server. Most FDE work is the other side: writing a connector that calls the customer's API, which is paginated, rate-limited and unforgiving.</p>`,
      code: [
        { t: "The events API: ordered checks, Problem Details, idempotency key", lang: "Python", src: String.raw`class EventsAPI(Quiet):
    """Checks run in a fixed order: who are you, may you, does it exist, can I parse it,
    does it make sense, does it conflict. Each failure has its own status code."""
    def do_POST(self):
        rid = self.headers.get("X-Request-Id", "-")
        tok = TOKENS.get(self.headers.get("Authorization", "")[7:])
        if not tok:                                                       # 1. authentication
            return self.reply(401, problem(401, "Unauthorized", "missing or invalid bearer token"),
                              {"WWW-Authenticate": "Bearer"}, "application/problem+json")
        if "events:write" not in tok["scopes"]:                           # 2. authorisation
            return self.reply(403, problem(403, "Forbidden", "token lacks scope events:write"),
                              ctype="application/problem+json")
        m = re.fullmatch(r"/v1/matches/([\w-]+)/events", self.path)
        match = MATCHES.get(m.group(1)) if m else None
        if not match or match["club"] != tok["club"]:                     # 3. existence (and tenant)
            return self.reply(404, problem(404, "Not Found", "no match " + (m.group(1) if m else self.path)),
                              ctype="application/problem+json")
        raw = self.body()
        try:                                                              # 4. syntax
            ev = json.loads(raw)
        except json.JSONDecodeError as e:
            return self.reply(400, problem(400, "Bad Request", "body is not valid JSON: " + str(e)),
                              ctype="application/problem+json")
        errors = []                                                       # 5. semantics
        if ev.get("type") not in TYPES:
            errors.append({"field": "type", "error": "must be one of " + ", ".join(sorted(TYPES))})
        if not isinstance(ev.get("minute"), int) or not 0 <= ev["minute"] <= 130:
            errors.append({"field": "minute", "error": "must be an integer 0-130"})
        if errors:
            return self.reply(422, problem(422, "Unprocessable Content", "event failed validation", errors=errors),
                              ctype="application/problem+json")
        key = self.headers.get("Idempotency-Key")                         # 6. conflicts
        h = hashlib.sha256(raw).hexdigest()
        if key in IDEM:
            if IDEM[key][0] != h:
                return self.reply(409, problem(409, "Conflict", "Idempotency-Key reused with a different body"),
                                  ctype="application/problem+json")
            return self.reply(201, IDEM[key][1], {"Idempotent-Replayed": "true"})
        try:                                                              # 7. do the work
            label = ev["player"].upper() if ev["type"] != "penalty" else ev["taker"]["name"].upper()
        except (KeyError, AttributeError, TypeError):                     # a real bug: penalty without taker
            SERVER_LOG.append("ERROR request_id=" + rid + " path=" + self.path + " KeyError 'taker' in event labeller")
            return self.reply(500, problem(500, "Internal Server Error", "unexpected error", request_id=rid),
                              ctype="application/problem+json")
        saved = {"id": "ev_" + str(len(match["events"]) + 1), "label": label, **ev}
        match["events"].append(saved)
        if key:
            IDEM[key] = (h, saved)
        self.reply(201, saved, {"Location": self.path + "/" + saved["id"]})

    def do_GET(self):
        tok = TOKENS.get(self.headers.get("Authorization", "")[7:])
        if not tok:
            return self.reply(401, problem(401, "Unauthorized", "missing or invalid bearer token"),
                              {"WWW-Authenticate": "Bearer"}, "application/problem+json")
        self.reply(200, {"events": MATCHES["rfc-2026-114"]["events"]})` },
        { t: "The gateway that produced 429, 502 and 504", lang: "Python", src: String.raw`ROUTES = {"/v1/matches": 18722, "/v1/reports": 18723, "/v1/stats": 18724, "/v1/exports": 18725}
LIMIT, WINDOW, SEEN = 20, 60, {}                          # 20 requests per token per 60 s


class Gateway(Quiet):
    def handle_any(self):
        rid = "req_" + uuid.uuid4().hex[:10]
        tok = self.headers.get("Authorization", "")
        now = time.time()
        hits = [t for t in SEEN.get(tok, []) if t > now - WINDOW] + [now]
        SEEN[tok] = hits
        if len(hits) > LIMIT:                                               # rate limit, before anything else
            wait = int(hits[-LIMIT - 1] + WINDOW - now) + 1
            return self.reply(429, problem(429, "Too Many Requests", str(LIMIT) + " requests per " + str(WINDOW) + " s"),
                              {"Retry-After": str(wait), "X-Request-Id": rid}, "application/problem+json")
        port = next((p for pre, p in ROUTES.items() if self.path.startswith(pre)), None)
        if port is None:
            return self.reply(404, problem(404, "Not Found", "no route"), {"X-Request-Id": rid}, "application/problem+json")
        body = self.body()
        fwd = {k: v for k, v in self.headers.items() if k.lower() in ("authorization", "content-type", "idempotency-key")}
        fwd["X-Request-Id"] = rid
        try:
            up = http.client.HTTPConnection("127.0.0.1", port, timeout=1.0)   # gateway's upstream timeout
            up.request(self.command, self.path, body=body or None, headers=fwd)
            r = up.getresponse()
            data = r.read()
        except ConnectionRefusedError:
            return self.reply(502, problem(502, "Bad Gateway", "upstream refused connection"),
                              {"X-Request-Id": rid}, "application/problem+json")
        except socket.timeout:
            return self.reply(504, problem(504, "Gateway Timeout", "upstream did not answer within 1.0 s"),
                              {"X-Request-Id": rid}, "application/problem+json")
        keep = {k: v for k, v in r.getheaders() if k.lower() in ("location", "retry-after", "www-authenticate", "idempotent-replayed")}
        keep["X-Request-Id"] = rid
        self.reply(r.status, data, keep, r.getheader("Content-Type") or "application/json")

    do_GET = do_POST = handle_any` }
      ],
      quiz: [
        { q: "A request has valid JSON but minute = 190. Which status, and why not 400?", o: ["400, because the request is wrong", "422: the body was parsed fine, its content is invalid; 400 is for requests that cannot be parsed", "409", "500"], a: 1, why: "In the run, broken JSON got 400 and parseable JSON with impossible values got 422 with both field errors listed." },
        { q: "A caller with a valid token asks for another club's match. What is the safest response?", o: ["403, explaining it belongs to another club", "404, as if it did not exist", "401", "200 with an empty body"], a: 1, why: "403 confirms the ID exists. Scoping existence checks to the caller's tenant and returning 404 leaks nothing." },
        { q: "The customer reports intermittent 504s. Which component most likely produced them?", o: ["The client", "A gateway or proxy that gave up waiting for an upstream", "The database", "The identity provider"], a: 1, why: "504 Gateway Timeout is generated by an intermediary when the upstream does not answer in time. In the run the gateway returned it after 1.0 s while the stats service needed 2.5 s." }
      ]
    },
    {
      t: "Building connectors to customer systems: pagination, rate limits and checkpoints",
      zero: `<p>In the last lesson we were the API and decided the status codes. Now we are the client. Riverside's member data lives in their ticketing platform: 1,050 members, at most 100 per page, and at most 4 requests per second per API key. We wrote a fake of that API and pointed three connectors at it. Real results:</p>
<div class="tbl"><table><thead><tr><th>Connector</th><th>What happened</th></tr></thead><tbody>
<tr><td>Naive: loop over pages, no error handling</td><td>Got 400 members, then crashed: <code>page 5: HTTP 429 {"error": "rate limit: 4 requests per second"}</code></td></tr>
<tr><td>"Just retry": retry immediately on any error</td><td>3,896 requests in 2.0 s, of which 3,885 were 429. It finished, by hammering the customer's API.</td></tr>
<tr><td>Proper: cursor pagination, honours <code>Retry-After</code>, saves a checkpoint after each page</td><td>13 requests, 2 of them 429 (each followed by the 1 s wait the server asked for). We killed it after page 6; it resumed from the checkpoint and finished with all 1,050 members, re-reading nothing.</td></tr>
</tbody></table></div>
<p>A <b>connector</b> is the code that copies data from a customer's system into yours. A <b>rate limit</b> is the customer's rule for how fast you may call them; when you go faster they answer <b>429 Too Many Requests</b>, often with a <code>Retry-After</code> header saying how many seconds to wait. <b>Pagination</b> is how an API splits a large result into pages. A <b>checkpoint</b> is a saved bookmark of how far you got.</p>
<p>The proper connector is the one you ship. The second one is the one that gets your API key revoked.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 420" role="img" aria-label="Three connectors against the same rate-limited ticketing API, and the timeline of the 13 requests the proper one made"><g data-s="1"><use href="#i-db" x="56" y="40" width="48" height="48" class="ico"/><text class="t-l" x="80" y="112" text-anchor="middle">Ticketing API</text><text class="t-n" x="80" y="132" text-anchor="middle">1,050 members</text><text class="t-n" x="80" y="150" text-anchor="middle">100 per page</text><text class="t-n" x="80" y="168" text-anchor="middle">4 req/s per key</text></g><g data-s="2"><path class="ln" d="M 140 64 L 186 48"/><rect class="n" x="190" y="24" width="120" height="48" rx="10"/><text class="t-l" x="250" y="54" text-anchor="middle">Naive</text><path class="ar" d="M 310 48 L 352 48"/><rect class="n-warn" x="356" y="24" width="350" height="48" rx="10"/><text class="t-b" x="370" y="44">Got 400 members, then crashed</text><text class="t-m" x="370" y="62">page 5: HTTP 429 rate limit</text></g><g data-s="3"><path class="ln" d="M 140 64 L 186 104"/><rect class="n" x="190" y="80" width="120" height="48" rx="10"/><text class="t-l" x="250" y="110" text-anchor="middle">Just retry</text><path class="ar" d="M 310 104 L 352 104"/><rect class="n-warn" x="356" y="80" width="350" height="48" rx="10"/><text class="t-b" x="370" y="100">3,896 requests in 2.0 s</text><text class="t-m" x="370" y="118">3,885 of them were 429</text></g><g data-s="4"><path class="ln" d="M 140 64 L 186 160"/><rect class="n-ai" x="190" y="136" width="120" height="48" rx="10"/><text class="t-l" x="250" y="166" text-anchor="middle">Proper</text><text class="t-b" x="22" y="236">The proper connector, request by request (cursor pagination, 100 per page)</text><rect class="n-ok" x="16" y="300" width="40" height="30" rx="6"/><text class="t-m" x="36" y="320" text-anchor="middle">p1</text><rect class="n-ok" x="61" y="300" width="40" height="30" rx="6"/><text class="t-m" x="81" y="320" text-anchor="middle">p2</text><rect class="n-ok" x="106" y="300" width="40" height="30" rx="6"/><text class="t-m" x="126" y="320" text-anchor="middle">p3</text><rect class="n-ok" x="151" y="300" width="40" height="30" rx="6"/><text class="t-m" x="171" y="320" text-anchor="middle">p4</text><path class="ln" d="M 18 338 L 144 338"/><text class="t-n" x="81" y="356" text-anchor="middle">0.0 s</text></g><g data-s="5"><rect class="n-warn" x="196" y="300" width="40" height="30" rx="6"/><text class="t-m" x="216" y="320" text-anchor="middle">429</text><path class="ar" d="M 217 296 C 226 266 253 266 262 296"/><text class="t-n" x="239.5" y="270" text-anchor="middle">wait 1 s</text><path class="ln" d="M 153 338 L 234 338"/><text class="t-n" x="193.5" y="356" text-anchor="middle">0.01 s</text><rect class="n-ok" x="241" y="300" width="40" height="30" rx="6"/><text class="t-m" x="261" y="320" text-anchor="middle">p5</text><rect class="n-ok" x="286" y="300" width="40" height="30" rx="6"/><text class="t-m" x="306" y="320" text-anchor="middle">p6</text><path class="ln" d="M 243 338 L 324 338"/><text class="t-n" x="283.5" y="356" text-anchor="middle">1.01 s</text></g><g data-s="6"><rect class="n-warn" x="333" y="290" width="60" height="50" rx="6"/><text class="t-b" x="363" y="312" text-anchor="middle">crash</text><text class="t-s" x="363" y="328" text-anchor="middle">restart</text><path class="ar" d="M 306 364 L 306 382"/><rect class="n-ai" x="196" y="386" width="220" height="26" rx="6"/><text class="t-m" x="306" y="403" text-anchor="middle">checkpoint {&quot;after_id&quot;: 600}</text></g><g data-s="7"><rect class="n-ok" x="399" y="300" width="40" height="30" rx="6"/><text class="t-m" x="419" y="320" text-anchor="middle">p7</text><rect class="n-ok" x="444" y="300" width="40" height="30" rx="6"/><text class="t-m" x="464" y="320" text-anchor="middle">p8</text><rect class="n-ok" x="489" y="300" width="40" height="30" rx="6"/><text class="t-m" x="509" y="320" text-anchor="middle">p9</text><rect class="n-ok" x="534" y="300" width="40" height="30" rx="6"/><text class="t-m" x="554" y="320" text-anchor="middle">p10</text><rect class="n-warn" x="579" y="300" width="40" height="30" rx="6"/><text class="t-m" x="599" y="320" text-anchor="middle">429</text><path class="ln" d="M 401 338 L 482 338"/><text class="t-n" x="441.5" y="356" text-anchor="middle">2.11 s</text><path class="ln" d="M 491 338 L 617 338"/><text class="t-n" x="554" y="356" text-anchor="middle">2.12 s</text><path class="ar" d="M 600 296 C 609 266 636 266 645 296"/><text class="t-n" x="622.5" y="270" text-anchor="middle">wait 1 s</text><rect class="n-ok" x="624" y="300" width="40" height="30" rx="6"/><text class="t-m" x="644" y="320" text-anchor="middle">p11</text><path class="ln" d="M 626 338 L 662 338"/><text class="t-n" x="644" y="356" text-anchor="middle">3.12 s</text><path class="ar" d="M 310 160 L 352 160"/><rect class="n-ok" x="356" y="136" width="350" height="48" rx="10"/><text class="t-b" x="370" y="156">13 requests, all 1,050 members</text><text class="t-m" x="370" y="174">2 were 429; re-read nothing after the crash</text></g></svg>`, steps: ["Riverside's ticketing platform holds 1,050 members. Its API returns at most 100 per page and allows at most 4 requests per second per API key.", "Connector 1 loops over the pages with no error handling. It got 400 members, then page 5 came back HTTP 429 (rate limit: 4 requests per second) and it crashed.", "Connector 2 retries immediately on any error. It finished, but with 3,896 requests in 2.0 s, of which 3,885 were 429: it hammered the customer's API.", "Connector 3 is the one you ship. It uses cursor pagination: each response returns next_cursor, which it sends back for the next page. Pages 1 to 3 came back at 0.0 s.", "Page 4 at 0.01 s, then the next request got 429 with Retry-After: 1. The connector waited exactly 1 s and sent the same request again: pages 5 and 6 at 1.01 s.", "After writing each page it saves a checkpoint, the cursor; after page 6 the file held {\"after_id\": 600}. Then we killed the process to simulate a crash.", "On restart it read the checkpoint and went on from page 7: pages 7 to 10 at 2.11–2.12 s, one more 429, a 1 s wait, and page 11 at 3.12 s. In total 13 requests, 2 of them 429, all 1,050 members, nothing re-read."], cap: "The same API, three connectors: only the one that pages by cursor, honours Retry-After and checkpoints after each page finishes politely, and it survived a crash (times from the real run)." },
      how: `<h4>Cursor pagination</h4>
<p>The first request has no cursor. Each response returns the page and a <code>next_cursor</code>; you send it back to get the next page, until it is null. Our fake's cursor is base64 of a small JSON object, and after page 6 the checkpoint file held:</p>
<pre class="snip">{"cursor": "eyJhZnRlcl9pZCI6IDYwMH0="}   →  decodes to  {"after_id": 600}</pre>
<p>So the cursor means "members with id greater than 600". This is <b>keyset pagination</b>: the server remembers nothing between calls, and each page is a fast indexed query. Treat real cursors as opaque strings; do not build them yourself.</p>
<h4>Honouring 429</h4>
<p>When the server says <code>Retry-After: 1</code>, wait one second and send the same request again. The header can also be an HTTP date, so the connector handles both forms. Waiting exactly what the server asks is both polite and the fastest way through: 13 requests in 3.12 s including the restart, against 3,896 requests for the hammering version. When there is no <code>Retry-After</code>, use exponential backoff with jitter, as taught in AI Module 2, lesson 7. How the server-side limiter works (token bucket, sliding window) is Core 4, lesson 11.</p>
<h4>Checkpoint after the write, upsert by id</h4>
<p>The order inside the loop is: fetch page, write its rows to our store, then save the cursor. If the process dies between the write and the checkpoint, the restart re-reads one page. That is harmless because rows are <b>upserted by id</b> (insert or overwrite), so a repeat changes nothing. Saving the checkpoint <i>before</i> writing would lose a page on a crash.</p>
<p>The log of the run, in the order things happened:</p>
<div class="tbl"><table><thead><tr><th>Time</th><th>Request</th><th>Status</th><th>Connector did</th></tr></thead><tbody><tr><td>0.0 s</td><td><code>/v1/members?limit=100</code></td><td>200</td><td>ok</td></tr><tr><td>0.0 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDEwMH0=</code></td><td>200</td><td>ok</td></tr><tr><td>0.0 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDIwMH0=</code></td><td>200</td><td>ok</td></tr><tr><td>0.01 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDMwMH0=</code></td><td>200</td><td>ok</td></tr><tr><td>0.01 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDQwMH0=</code></td><td>429</td><td>wait 1 s (Retry-After)</td></tr><tr><td>1.01 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDQwMH0=</code></td><td>200</td><td>ok</td></tr><tr><td>1.01 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDUwMH0=</code></td><td>200</td><td>ok</td></tr><tr><td></td><td><i>simulated crash (pod evicted); restarted, read checkpoint</i></td><td></td><td></td></tr><tr><td>2.11 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDYwMH0=</code></td><td>200</td><td>ok</td></tr><tr><td>2.11 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDcwMH0=</code></td><td>200</td><td>ok</td></tr><tr><td>2.12 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDgwMH0=</code></td><td>200</td><td>ok</td></tr><tr><td>2.12 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDkwMH0=</code></td><td>200</td><td>ok</td></tr><tr><td>2.12 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDEwMDB9</code></td><td>429</td><td>wait 1 s (Retry-After)</td></tr><tr><td>3.12 s</td><td><code>/v1/members?limit=100&amp;cursor=eyJhZnRlcl9pZCI6IDEwMDB9</code></td><td>200</td><td>ok</td></tr></tbody></table></div>`,
      deep: `<h4>Offset pagination breaks when data changes</h4>
<p>Offset pagination says "skip 300 rows, give me 100". It is simple and common in older APIs. We ran the same sync twice while the customer deleted 5 members (ids 10–14) from page 1 just after we read page 3:</p>
<div class="tbl"><table><thead><tr><th></th><th>Offset (<code>?offset=300</code>)</th><th>Cursor (<code>after_id</code>)</th></tr></thead><tbody>
<tr><td>Members that still exist and we never fetched</td><td><b>301–305 (5)</b></td><td>none</td></tr>
<tr><td>Deleted members still in our copy</td><td>10–14 (5)</td><td>10–14 (5)</td></tr>
</tbody></table></div>
<p>With offsets, deleting 5 rows shifted everything after them 5 places left, so members 301–305 slid onto a page we had already read. Nothing errored; five members were silently missing. The cursor version missed nothing, because "after id 300" does not depend on how many rows come before.</p>
<p>Neither version noticed the deletes. A sync that only reads what exists cannot see what disappeared. You need the source to tell you (a <code>deleted</code> event, a tombstone record, a "deleted since" endpoint) or a periodic <b>reconciliation</b>: compare the full list of IDs on both sides and remove the extras. Lesson 5 builds on this.</p>
<h4>Other kinds of customer systems</h4>
<ul>
<li><b>GraphQL APIs</b> paginate with cursors in "connections" and often limit by query cost rather than request count; read the cost in the response.</li>
<li><b>SOAP services</b>, common in older enterprise software, use XML envelopes described by a WSDL file. Generate a client from the WSDL rather than writing XML by hand.</li>
<li><b>A read replica of their database</b>: ask for a read-only user and a view with exactly the columns you need; page by primary key, never by OFFSET on a big table.</li>
<li><b>Files</b> (CSV exports dropped on SFTP or object storage): agree on encoding, delimiter, header row and timezone in writing, and keep each file you processed.</li>
</ul>
<p>Some customer systems have no API at all, such as a 15-year-old on-premises ERP. Lesson 14 builds that case end to end: a read-only view, a nightly file with a manifest, and a scheduled loader that checks every file before loading it.</p>`,
      prod: `<ul>
<li><b>The rate limit belongs to the API key, not your process.</b> Five workers each obeying "4 per second" make 20. Share one limiter across workers, or give each a slice.</li>
<li><b>Measure the right things</b>: rows per second, 429s per minute, sync lag (how old is the newest row we have), and pages re-read after restarts.</li>
<li><b>Ask the customer for the limits in writing</b>, and for a sandbox with realistic volume. Limits in the docs are often not the limits in production.</li>
<li><b>Store the checkpoint where a restarted pod can find it</b> (a database row, not a local file) and include the sync's start time, so you can tell a stuck sync from a slow one.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I page with cursors, not offsets, because offsets skip rows when data changes underneath; in a test, deleting five rows mid-sync made the offset version silently miss five members. I honour 429 and Retry-After with one shared limiter per API key, upsert by id and checkpoint after each write so a crash resumes instead of restarting. Deletes need a separate signal or a reconciliation pass."</div>
<p><b>Next:</b> polling a whole API to find a few changes is slow and expensive. The customer's system can tell us instead, with webhooks, as long as we can trust them.</p>`,
      code: [
        { t: "The connector: Retry-After, cursor pagination, checkpoint after write", lang: "Python", src: String.raw`def retry_after_seconds(value):
    """Retry-After is either a number of seconds or an HTTP date."""
    if value.isdigit():
        return int(value)
    return max(0, email.utils.parsedate_to_datetime(value).timestamp() - time.time())


def get_with_rate_limit(url, key, log, max_waits=10):
    for _ in range(max_waits):
        t0 = time.perf_counter()
        r = call("GET", url, {"X-Api-Key": key})
        entry = {"t": round(time.perf_counter() - START, 2), "url": url.replace(API, ""), "status": r["status"]}
        if r["status"] == 429:
            wait = retry_after_seconds(dict(r["resp_headers"])["Retry-After"])
            entry["action"] = "wait " + str(wait) + " s (Retry-After)"
            log.append(entry)
            time.sleep(wait)
            continue
        if r["status"] != 200:
            raise RuntimeError("HTTP " + str(r["status"]) + ": " + r["resp_body"])
        entry["action"] = "ok"
        log.append(entry)
        return json.loads(r["resp_body"])
    raise RuntimeError("still rate limited after " + str(max_waits) + " waits")


def sync(key, checkpoint_file, sink, log, crash_after_pages=None):
    """Cursor pagination with a checkpoint saved after every page, so a crash resumes, not restarts."""
    cursor = json.load(open(checkpoint_file))["cursor"] if os.path.exists(checkpoint_file) else None
    pages = 0
    while True:
        url = API + "/v1/members?limit=100" + ("&cursor=" + cursor if cursor else "")
        body = get_with_rate_limit(url, key, log)
        for m in body["data"]:
            sink[m["id"]] = m                                  # upsert by id: re-reading a page is harmless
        cursor = body["next_cursor"]
        json.dump({"cursor": cursor}, open(checkpoint_file, "w"))   # save progress AFTER writing the page
        pages += 1
        if cursor is None:
            os.remove(checkpoint_file)
            return pages
        if crash_after_pages and pages == crash_after_pages:
            raise SystemExit("simulated crash (pod evicted)")` },
        { t: "The fake ticketing API it ran against (rate limit, offset and cursor pages)", lang: "Python", src: String.raw`class TicketingAPI(Quiet):
    def do_GET(self):
        u = urllib.parse.urlsplit(self.path)
        q = dict(urllib.parse.parse_qsl(u.query))
        key = self.headers.get("X-Api-Key", "")
        now = time.time()
        hits = [t for t in HITS.get(key, []) if t > now - 1.0]
        if len(hits) >= RATE:
            HITS[key] = hits
            return self.reply(429, {"error": "rate limit: 4 requests per second"}, {"Retry-After": "1"})
        HITS[key] = hits + [now]
        limit = int(q.get("limit", 100))
        if limit > 100:
            return self.reply(400, {"error": "limit must be <= 100"})
        ids = sorted(MEMBERS)
        if "offset" in q:                                    # offset pagination: "skip N rows"
            page = ids[int(q["offset"]):int(q["offset"]) + limit]
            return self.reply(200, {"data": [MEMBERS[i] for i in page]})
        after = json.loads(base64.urlsafe_b64decode(q["cursor"]))["after_id"] if q.get("cursor") else 0
        page = [i for i in ids if i > after][:limit]         # keyset pagination: "rows after id X"
        nxt = base64.urlsafe_b64encode(json.dumps({"after_id": page[-1]}).encode()).decode() \
            if len(page) == limit else None
        self.reply(200, {"data": [MEMBERS[i] for i in page], "next_cursor": nxt})` }
      ],
      quiz: [
        { q: "During a sync using ?offset=, the customer deletes 5 rows from page 1 after you have read page 3. What happens?", o: ["Nothing; offsets are stable", "Five rows that still exist slide onto pages you already read, and you silently miss them", "The API returns 409", "You fetch five rows twice"], a: 1, why: "In the run, members 301–305 were never fetched. Deleting rows earlier in the order shifts later rows to lower offsets. Keyset cursors don't have this problem." },
        { q: "Where in the loop should the connector save its checkpoint?", o: ["Before fetching the page", "After writing the page's rows to the destination", "Only at the end of the sync", "It doesn't matter"], a: 1, why: "Saving after the write means a crash re-reads at most one page, which upsert-by-id makes harmless. Saving before the write can lose a page; saving only at the end restarts everything." },
        { q: "You run five connector workers, each limited to 4 requests per second, against an API that allows 4 per second per key. What happens?", o: ["Each worker is fine", "Together they send up to 20 per second and most requests get 429", "The API raises your limit", "Only the first worker is throttled"], a: 1, why: "The limit is per API key. Workers must share one limiter or split the budget." }
      ]
    },
    {
      t: "Sync strategies, webhooks and idempotency",
      zero: `<p>The connector in the last lesson asked Riverside's ticketing API for every member, page by page. If only three members changed today, that is a lot of requests to find three rows. A <b>webhook</b> turns this around: when something happens (a ticket is bought), the ticketing platform sends an HTTP POST to a URL we give them.</p>
<p>The catch is that our webhook URL is on the network, and anyone who finds it can POST to it. So each delivery is signed with a secret that only the platform and we know. We wrote the receiver in Go and sent it six deliveries. Real results:</p>
<div class="tbl"><table><thead><tr><th>Delivery</th><th>Event ID</th><th>Status</th><th>Receiver said</th></tr></thead><tbody><tr><td>valid delivery</td><td><code>evt_9001</code></td><td><b>200</b></td><td>{"status":"accepted"}</td></tr><tr><td>same delivery retried by the sender</td><td><code>evt_9001</code></td><td><b>200</b></td><td>{"status":"duplicate ignored"}</td></tr><tr><td>replay of a request captured 15 min ago</td><td><code>evt_8770</code></td><td><b>401</b></td><td>timestamp 1797943003 is 15m0s away from now (limit 5m0s)</td></tr><tr><td>tampered: amount changed, signature kept</td><td><code>evt_9002</code></td><td><b>401</b></td><td>signature mismatch</td></tr><tr><td>signed with the wrong secret</td><td><code>evt_9003</code></td><td><b>401</b></td><td>signature mismatch</td></tr><tr><td>no signature header</td><td><code>evt_9004</code></td><td><b>401</b></td><td>missing t or v1 in signature header</td></tr></tbody></table></div>
<p>And the receiver's own log, line for line:</p>
<pre class="snip">ACCEPT id=evt_9001 bytes=104
DUPLICATE id=evt_9001 ignored
REJECT id=evt_8770 reason="timestamp 1797943003 is 15m0s away from now (limit 5m0s)"
REJECT id=evt_9002 reason="signature mismatch"
REJECT id=evt_9003 reason="signature mismatch"
REJECT id=evt_9004 reason="missing t or v1 in signature header"</pre>
<p>Only the first delivery was processed. The retried duplicate was acknowledged with 200 but ignored. The replayed, tampered, wrongly signed and unsigned requests were rejected. The signature is an <b>HMAC</b> (hash-based message authentication code): a hash of the message mixed with the shared secret. Without the secret you cannot produce it, and changing one byte of the message changes all of it.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="How the Go webhook receiver handled six real deliveries: four checks in order, and which delivery each check stopped"><g data-s="1"><use href="#i-gear" x="20" y="14" width="40" height="40" class="ico"/><text class="t-l" x="40" y="72" text-anchor="middle">Platform</text><path class="ar" d="M 72 34 L 128 34"/><text class="t-s" x="100" y="26" text-anchor="middle">POST</text><rect class="n" x="132" y="10" width="578" height="58" rx="10"/><text class="t-m" x="146" y="32">{&quot;id&quot;:&quot;evt_9001&quot;,&quot;type&quot;:&quot;ticket.purchased&quot;,…}</text><text class="t-s" x="146" y="52">raw body, 104 bytes</text><text class="t-n" x="700" y="32" text-anchor="end">evt_9001</text></g><g data-s="2"><rect class="n-ai" x="132" y="74" width="578" height="40" rx="10"/><text class="t-m" x="146" y="90">Webhook-Signature: t=1797943903,</text><text class="t-m" x="146" y="106">v1=60afeb5e33468062… = HMAC-SHA256(secret, t + &quot;.&quot; + raw body)</text></g><g data-s="3"><path class="ar" d="M 210 114 L 210 144"/><path class="n-ai" d="M210 148 L288 172 L210 196 L132 172 Z"/><text class="t-b" x="210" y="177" text-anchor="middle">t and v1?</text><text class="t-s" x="120" y="177" text-anchor="end">parse header</text><path class="ar-w" d="M 288 172 L 328 172"/><rect class="n-warn" x="332" y="148" width="370" height="48" rx="10"/><text class="t-m" x="346" y="167">evt_9004: no signature header</text><text class="t-s" x="346" y="185">missing t or v1 in signature header</text><text class="t-n" x="690" y="167" text-anchor="end">401</text></g><g data-s="4"><path class="ar" d="M 210 196 L 210 214"/><path class="n-ai" d="M210 218 L288 242 L210 266 L132 242 Z"/><text class="t-b" x="210" y="247" text-anchor="middle">within 5 min?</text><text class="t-s" x="120" y="247" text-anchor="end">timestamp</text><path class="ar-w" d="M 288 242 L 328 242"/><rect class="n-warn" x="332" y="218" width="370" height="48" rx="10"/><text class="t-m" x="346" y="237">evt_8770: captured 15 min ago, signature valid</text><text class="t-s" x="346" y="255">timestamp 1797943003 is 15m0s away from now (limit 5m0s)</text><text class="t-n" x="690" y="237" text-anchor="end">401</text></g><g data-s="5"><path class="ar" d="M 210 266 L 210 284"/><path class="n-ai" d="M210 288 L288 312 L210 336 L132 312 Z"/><text class="t-b" x="210" y="317" text-anchor="middle">HMAC equal?</text><text class="t-s" x="120" y="317" text-anchor="end">constant-time</text><path class="ar-w" d="M 288 312 L 328 312"/><rect class="n-warn" x="332" y="288" width="370" height="48" rx="10"/><text class="t-m" x="346" y="307">evt_9002 tampered · evt_9003 wrong secret</text><text class="t-s" x="346" y="325">signature mismatch, for both</text><text class="t-n" x="690" y="307" text-anchor="end">401</text></g><g data-s="6"><path class="ar" d="M 210 336 L 210 354"/><path class="n-ai" d="M210 358 L288 382 L210 406 L132 382 Z"/><text class="t-b" x="210" y="387" text-anchor="middle">new event ID?</text><text class="t-s" x="120" y="387" text-anchor="end">dedup</text><path class="ar" d="M 288 382 L 328 382"/><rect class="n-ai" x="332" y="358" width="370" height="48" rx="10"/><text class="t-m" x="346" y="377">evt_9001 again: the sender retried</text><text class="t-s" x="346" y="395">duplicate ignored, acknowledged so it stops</text><text class="t-n" x="690" y="377" text-anchor="end">200</text></g><g data-s="7"><path class="ar" d="M 210 406 L 210 422"/><rect class="n-ok" x="100" y="426" width="220" height="38" rx="10"/><text class="t-b" x="210" y="450" text-anchor="middle">queue it, answer fast</text><path class="ln" d="M 320 445 L 328 445"/><text class="t-m" x="342" y="442">evt_9001: ACCEPT bytes=104</text><text class="t-s" x="342" y="458">{&quot;status&quot;:&quot;accepted&quot;}, processed once</text><text class="t-n" x="690" y="442" text-anchor="end">200</text></g></svg>`, steps: ["The ticketing platform POSTs an event to our webhook URL: evt_9001, ticket.purchased, a raw body of 104 bytes. Anyone who finds the URL could POST to it too.", "So the platform signs every delivery: HMAC-SHA256 with a secret only it and we know, over the Unix time t, a dot and the raw body. It sends t=1797943903 and the signature v1=60afeb5e… in a header.", "Our Go receiver checks in order. Check 1: does the header have both t and v1? The delivery with no signature header (evt_9004) was rejected with 401.", "Check 2: is t within 5 minutes of now? A request captured 15 minutes earlier (evt_8770) still had a valid signature; only this check stopped it.", "Check 3: recompute the HMAC and compare with v1 in constant time. The tampered delivery (amount changed, evt_9002) and the one signed with the wrong secret (evt_9003) both failed: signature mismatch, 401.", "Check 4, after verification on purpose: have we seen this event ID? Senders deliver at least once, so evt_9001 arrived again. It got 200, so the sender stops, but was not processed again.", "Only the first delivery got through all four checks. The receiver puts it on a queue and answers 200 {\"status\":\"accepted\"} at once; the log reads ACCEPT id=evt_9001 bytes=104."], cap: "Six real deliveries, four checks in order: header, timestamp, HMAC, duplicate. Only evt_9001 was processed, exactly once." },
      how: `<h4>What the sender signs</h4>
<p>For every delivery the platform takes the current Unix time and the raw body, joins them with a dot, and computes HMAC-SHA256 with the shared secret. In our run the signed string started like this:</p>
<pre class="snip">1797943903.{"id":"evt_9001","type":"ticket.purchased","data"…</pre>
<p>and the header sent with it was:</p>
<pre class="snip">Webhook-Signature: t=1797943903,v1=60afeb5e33468062450518cf1894bc60e0cb0ca9d7ce6d285af2e2ea04e52b10</pre>
<h4>What the receiver checks, in order</h4>
<ol>
<li><b>Parse the header</b> into <code>t</code> (timestamp) and <code>v1</code> (signature). Missing either: reject (the last row).</li>
<li><b>Check the timestamp</b> is within 5 minutes of now. The captured request from 15 minutes ago had a perfectly valid signature; only the timestamp check stopped it. Including the timestamp <i>inside</i> the signed string stops an attacker from just updating the header.</li>
<li><b>Recompute the HMAC</b> over <code>t + "." + raw body</code> and compare it with <code>v1</code> using a constant-time comparison (<code>hmac.Equal</code> in Go, <code>hmac.compare_digest</code> in Python). A normal string comparison stops at the first different character, and the time it takes can leak how many characters matched.</li>
<li><b>Deduplicate</b> on the event ID. Senders deliver <i>at least once</i>: if our 200 got lost, they send again. The second delivery of <code>evt_9001</code> got 200 (so the sender stops) and was not processed again.</li>
<li><b>Acknowledge fast, work later.</b> Put the event on a queue and return 2xx in milliseconds. Senders time out after a few seconds and retry, which creates more duplicates.</li>
</ol>
<p>Dedup happens after verification on purpose: otherwise an attacker could fill the "seen" table with fake IDs.</p>`,
      deep: `<h4>Verify the raw bytes, not re-encoded JSON</h4>
<p>A common bug: the web framework parses the JSON body, and the code re-serialises it to verify. We tried it. The body as sent was 104 bytes; after <code>json.loads</code> and <code>json.dumps</code> it was 114 bytes, because Python's default separators add spaces:</p>
<pre class="snip">sent:          {"id":"evt_9001","type":"ticket.purchased","data":{"order":"ORD-5521","member_id":42,"amount_inr":2400}}
re-serialised: {"id": "evt_9001", "type": "ticket.purchased", "data": {"order": "ORD-5521", "member_id": 42, "amount_inr": 2400}}</pre>
<p>Same data, different bytes, so a different HMAC (<code>60afeb5e33468062…</code> vs <code>bdf13ba3819ff148…</code>). Read the raw body first, verify, then parse.</p>
<h4>Secret rotation</h4>
<p>"Signed with the wrong secret" is also what an honest delivery looks like on the day the secret is rotated. During rotation, accept signatures from both the old and new secret, then remove the old one.</p>
<h4>Choosing a sync strategy</h4>
<div class="tbl"><table><thead><tr><th>Strategy</th><th>How fresh</th><th>Load on the customer</th><th>Catches deletes?</th></tr></thead><tbody>
<tr><td>Full re-read on a schedule</td><td>Interval</td><td>Every row, every time (11 pages for 1,050 members)</td><td>Yes, by comparison</td></tr>
<tr><td>Incremental: "changed since my checkpoint"</td><td>Interval</td><td>Only changed rows</td><td>Only if the API reports deletes</td></tr>
<tr><td>Webhooks</td><td>Seconds</td><td>One request per change</td><td>Only if a delete event exists</td></tr>
<tr><td>Change data capture (CDC): read the database's change log</td><td>Seconds</td><td>Low, but needs database access</td><td>Yes</td></tr>
</tbody></table></div>
<p>In lesson 4 both pagination styles kept the 5 deleted members. Webhooks do not fix that by themselves: deliveries get lost when your receiver is down, and many platforms send no delete events. The robust pattern is <b>webhooks for freshness plus a scheduled reconciliation</b> (a periodic full comparison of IDs) for correctness. The incremental strategy has its own trap, which is the subject of lesson 7.</p>
<h4>Idempotent processing</h4>
<p>Deduplication at the door is not enough when two workers pick up the same event, or one crashes halfway. Make the effect idempotent too: a unique constraint on the event ID in the same database transaction as the side effect. AI Module 6, lesson 7 applies the same idea to an agent issuing refunds.</p>
<h4>When we are the sender: delivering to an endpoint that keeps failing</h4>
<p>Everything above is the receiver's side. Often the FDE builds the other side: our system tells the customer "booking confirmed" by POSTing to <i>their</i> URL, and their endpoint is the unreliable one. We wrote that sender in Python and pointed it at a scripted customer endpoint written in Go, running locally. The endpoint was down (503 Service Unavailable) for the first 2 seconds. After that it accepted at most 20 requests per 100 ms. One request in ten it answered only after 1 second, when the work was already done. A ticket sale opens and 100 events must be delivered at once. Same events, same endpoint, two retry schedules. Real results:</p>
<div class="tbl"><table><thead><tr><th></th><th>Backoff, no jitter</th><th>Backoff with full jitter</th></tr></thead><tbody>
<tr><td>Delivered</td><td>58 of 100</td><td><b>99 of 100</b></td></tr>
<tr><td>Sent to the dead-letter queue after 8 attempts</td><td>42</td><td>1</td></tr>
<tr><td>Rejected as overloaded after the endpoint came back</td><td>180</td><td>0</td></tr>
<tr><td>Most retries in any 100 ms after it came back</td><td>100</td><td>10</td></tr>
<tr><td>Time to deliver: median / 95th percentile / slowest</td><td>6.34 / 9.56 / 10.04 s</td><td>3.14 / 4.92 / 7.12 s</td></tr>
<tr><td>Total attempts</td><td>742</td><td>695</td></tr>
<tr><td>Duplicates the endpoint recognised and ignored</td><td>2</td><td>6</td></tr>
</tbody></table></div>
<p><b>Exponential backoff</b> means waiting longer after each failure: 0.1 s, then 0.2, 0.4, 0.8, 1.6, then 3.2 s for every later try. Without <b>jitter</b> (added randomness), all 100 events failed together, so they also retried together. All 100 arrived in the same instant just after the endpoint recovered; 20 got through, and the other 80 were rejected and came back together again. With <b>full jitter</b>, each retry waits a random time between zero and the backoff. The same retries are spread out: the peak after recovery fell from 100 to 10 requests per 100 ms, and nothing was rejected for overload. This failure has a name, the <b>thundering herd</b>. A second run of the jitter schedule delivered 98 of 100; the large gap to no jitter is the stable result.</p>
<p>The rest of the sender's design (the code block "Our outbound webhook sender"):</p>
<ul>
<li><b>Sign every attempt</b> the way the receiver above checks it, an HMAC over the timestamp and the raw body. Re-sign on each attempt so the timestamp stays inside the receiver's 5-minute window.</li>
<li><b>Keep the same event ID on every attempt.</b> The slow answers arrived after our 0.5 s timeout, so we retried work the endpoint had already done. It ignored those duplicates (2 and 6 in the table) only because the ID matched.</li>
<li><b>Retry only what can succeed later</b>: timeouts, 429 and 5xx. A 400, 401, 404 or 410 goes straight to the dead-letter queue, because sending it again will not change the answer.</li>
<li><b>Dead-letter, then replay.</b> After 8 attempts an event goes to a <b>dead-letter queue</b> (DLQ), a store of events that could not be delivered. When the customer confirmed their endpoint was healthy, we replayed it: 42 of 42 delivered for the no-jitter run, 1 of 1 for the jitter run, and the endpoint ended with exactly 100 unique events each time.</li>
<li><b>Retry for longer than real outages last.</b> Our 8 attempts covered about 10 seconds, enough for a 2-second outage on a laptop. Real senders keep retrying for hours or days and document the schedule, because an endpoint that is down overnight must not lose the night's events.</li>
</ul>
<p>One gap remains in front of the sender. If the booking is saved and the process crashes before the event is queued, the customer never hears about it. The <b>transactional outbox</b> closes it: write the event into an outbox table in the same database transaction as the booking, and let the sender read from that table (Core 4, lesson 10). The case for jitter follows the AWS Builders' Library article on timeouts, retries and backoff (in resources).</p>`,
      prod: `<ul>
<li><b>Expect storms.</b> A ticket sale opens and thousands of events arrive in a minute. A receiver that only verifies and enqueues handles it; one that does the work inline times out and triggers retries.</li>
<li><b>Keep a dead-letter queue</b> for events that fail processing repeatedly, with an alert and a replay tool. The same holds when we are the sender: monitor delivery attempts, DLQ size and the oldest undelivered event per customer.</li>
<li><b>Monitor</b>: deliveries per minute, rejection reasons (a sudden rise in "signature mismatch" means a secret changed), queue age, duplicates.</li>
<li><b>Store the secret in a secret manager</b>, read it from the environment (our receiver refuses to start without <code>WEBHOOK_SECRET</code>), and never log it.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I verify an HMAC over the timestamp and the raw body with a constant-time compare, reject timestamps outside five minutes to stop replays, dedupe on the event ID because delivery is at least once, return 2xx fast and process from a queue with an idempotent write. Webhooks give freshness; a scheduled reconciliation gives correctness, because deliveries get lost and deletes often aren't sent."</div>
<p><b>Next:</b> the connector and receiver now work on your laptop. The next lesson is about the day they don't work at the customer.</p>`,
      code: [
        { t: "The Go webhook receiver used in the run (standard library only)", lang: "Go", src: String.raw`// Webhook receiver for Riverside's ticketing events.
// Verifies an HMAC-SHA256 signature over "timestamp.rawbody", rejects old timestamps,
// and ignores duplicate deliveries of the same event id. Standard library only.
package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

const tolerance = 5 * time.Minute

var (
	secret = []byte(os.Getenv("WEBHOOK_SECRET")) // from a secret store, never in code
	mu     sync.Mutex
	seen   = map[string]bool{} // production: a table with a unique key on event id
)

func verify(header string, body []byte, now time.Time) error {
	var ts, sig string
	for _, part := range strings.Split(header, ",") {
		k, v, _ := strings.Cut(strings.TrimSpace(part), "=")
		switch k {
		case "t":
			ts = v
		case "v1":
			sig = v
		}
	}
	if ts == "" || sig == "" {
		return fmt.Errorf("missing t or v1 in signature header")
	}
	sec, err := strconv.ParseInt(ts, 10, 64)
	if err != nil {
		return fmt.Errorf("bad timestamp")
	}
	if d := now.Sub(time.Unix(sec, 0)); d > tolerance || d < -tolerance {
		return fmt.Errorf("timestamp %s is %s away from now (limit %s)", ts, d.Round(time.Second), tolerance)
	}
	mac := hmac.New(sha256.New, secret)
	mac.Write([]byte(ts + "."))
	mac.Write(body) // the RAW bytes, exactly as received
	want := hex.EncodeToString(mac.Sum(nil))
	if !hmac.Equal([]byte(want), []byte(sig)) { // constant-time comparison
		return fmt.Errorf("signature mismatch")
	}
	return nil
}

func handler(w http.ResponseWriter, r *http.Request) {
	body, err := io.ReadAll(io.LimitReader(r.Body, 1<<20))
	if err != nil {
		http.Error(w, "read error", http.StatusBadRequest)
		return
	}
	if err := verify(r.Header.Get("Webhook-Signature"), body, time.Now()); err != nil {
		log.Printf("REJECT id=%s reason=%q", r.Header.Get("Webhook-Id"), err)
		http.Error(w, err.Error(), http.StatusUnauthorized)
		return
	}
	id := r.Header.Get("Webhook-Id")
	mu.Lock()
	dup := seen[id]
	seen[id] = true
	mu.Unlock()
	if dup {
		log.Printf("DUPLICATE id=%s ignored", id)
		fmt.Fprintln(w, "{\"status\":\"duplicate ignored\"}") // 2xx, so the sender stops retrying
		return
	}
	log.Printf("ACCEPT id=%s bytes=%d", id, len(body))
	// Real code: put the event on a queue here and return; do the slow work in a worker.
	fmt.Fprintln(w, "{\"status\":\"accepted\"}")
}

func main() {
	if len(secret) == 0 {
		log.Fatal("WEBHOOK_SECRET not set")
	}
	addr := os.Getenv("ADDR")
	if addr == "" {
		addr = "127.0.0.1:18741"
	}
	http.HandleFunc("/webhooks/ticketing", handler)
	log.SetFlags(0)
	log.Fatal(http.ListenAndServe(addr, nil))
}` },
        { t: "How the sender signs each delivery (Python)", lang: "Python", src: String.raw`def sign(body: bytes, ts: int, secret: str = SECRET) -> str:
    """What the sender (Riverside's ticketing platform) does for every delivery."""
    mac = hmac.new(secret.encode(), str(ts).encode() + b"." + body, hashlib.sha256).hexdigest()
    return "t=" + str(ts) + ",v1=" + mac` },
        { t: "Our outbound webhook sender: signing, backoff with full jitter, dead-letter queue (run against a local flaky endpoint)", lang: "Python", src: String.raw`# outbound.py: we are the SENDER. Deliver 100 signed webhooks to the customer's endpoint (flaky/main.go),
# which is down for 2 s and then accepts at most 20 requests per 100 ms.
# Same events, two retry schedules: exponential backoff without jitter, and with full jitter.
import hashlib, heapq, hmac, json, os, random, threading, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

SECRET = os.environ["WEBHOOK_SECRET"].encode()
BASE_URL = "http://127.0.0.1:18952"
BASE, CAP, MAX_ATTEMPTS, TIMEOUT = 0.1, 3.2, 8, 0.5     # seconds
PERMANENT = {400, 401, 403, 404, 410, 422}               # retrying will not help: dead-letter now


def sign(body: bytes) -> str:
    ts = str(int(time.time()))
    return "t=" + ts + ",v1=" + hmac.new(SECRET, ts.encode() + b"." + body, hashlib.sha256).hexdigest()


def post(event: dict, attempt: int):
    body = json.dumps(event, separators=(",", ":")).encode()
    req = urllib.request.Request(BASE_URL + "/hooks/riverside", data=body, method="POST", headers={
        "Content-Type": "application/json",
        "Webhook-Id": event["id"],                 # the same id on every attempt: the receiver dedups on it
        "Webhook-Attempt": str(attempt),
        "Webhook-Signature": sign(body)})          # re-signed per attempt, so the timestamp is fresh
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
            return resp.status
    except urllib.error.HTTPError as e:
        return e.code
    except OSError:
        return "timeout"


def backoff(attempt: int, rng: random.Random, jitter: bool) -> float:
    """Delay before retry number attempt (1 = first retry): 0.1, 0.2, 0.4 ... capped at 3.2 s."""
    ceiling = min(CAP, BASE * 2 ** (attempt - 1))
    return rng.uniform(0, ceiling) if jitter else ceiling      # full jitter: anywhere in [0, ceiling]


def deliver_all(events, jitter, seed):
    rng, lock = random.Random(seed), threading.Lock()
    t0 = time.perf_counter()
    queue = [(t0, i, e, 1) for i, e in enumerate(events)]      # (due time, tiebreak, event, attempt)
    heapq.heapify(queue)
    done, dlq, n_attempts, inflight = {}, [], [0], [0]

    def attempt(i, e, n):
        status = post(e, n)
        with lock:
            n_attempts[0] += 1
            inflight[0] -= 1
            if status == 200:
                done[e["id"]] = time.perf_counter() - t0
            elif status in PERMANENT or n == MAX_ATTEMPTS:
                dlq.append({"id": e["id"], "attempts": n, "last_status": status})
            else:                                               # 429, 5xx, timeout: try again later
                heapq.heappush(queue, (time.perf_counter() + backoff(n, rng, jitter), i, e, n + 1))

    with ThreadPoolExecutor(max_workers=120) as pool:
        while True:
            with lock:
                if not queue and inflight[0] == 0:
                    break
                due = []
                while queue and queue[0][0] <= time.perf_counter():
                    due.append(heapq.heappop(queue))
                inflight[0] += len(due)
            for _, i, e, n in due:
                pool.submit(attempt, i, e, n)
            time.sleep(0.002)
    return done, dlq, n_attempts[0]` }
      ],
      quiz: [
        { q: "A captured, correctly signed request from 15 minutes ago is sent again. Which check stops it?", o: ["The HMAC check", "The timestamp tolerance, because the timestamp is part of the signed string", "TLS", "JSON parsing"], a: 1, why: "Its signature is genuinely valid. In the run the receiver rejected it only because the timestamp was 15 minutes old; the attacker can't change the timestamp without breaking the HMAC." },
        { q: "Why must the receiver verify the raw request body rather than re-serialised JSON?", o: ["Raw bytes are faster", "Re-serialising can change spacing or key order, which changes the HMAC even though the data is the same", "JSON can't be hashed", "The sender signs only the headers"], a: 1, why: "In the run the same event was 104 bytes as sent and 114 after json.dumps, with a completely different HMAC." },
        { q: "The sender delivers the same event twice because your first 200 was lost. What should the receiver do?", o: ["Return 409 so the sender stops", "Return 2xx and skip processing, because it has already seen that event ID", "Process it again", "Return 500"], a: 1, why: "A 2xx stops the retries; deduplicating on the event ID prevents double processing. A 4xx or 5xx would make many senders retry again." },
{ q: "Your sender retries failed webhooks with exponential backoff but no jitter. The customer's endpoint is down for 2 seconds during a ticket sale. What happened in the run?", o: ["Every event was delivered as soon as the endpoint came back", "All 100 events retried at the same instants, overloaded the recovered endpoint, and 42 ended in the dead-letter queue", "The endpoint rejected the signatures", "Backoff without jitter sends fewer requests, so it did better"], a: 1, why: "Events that fail together retry together. 100 retries landed in one 100 ms window after recovery and 80 were rejected each time. With full jitter the peak was 10 and 99 of 100 were delivered." },
        { q: "Our sender timed out after 0.5 s, but the customer's endpoint had already processed the event and answered at 1 s. What stops the retry from booking twice?", o: ["A longer timeout", "Sending the same event ID on every attempt, so the receiver can recognise and ignore the duplicate", "Re-signing the request", "Retrying only once"], a: 1, why: "A timeout does not tell you whether the work happened. Delivery is at least once; the stable event ID is what makes duplicates harmless (6 were ignored in the jitter run)." }
      ]
    },
    {
      t: "Debugging an integration that works in dev but fails in production",
      zero: `<p>The connector from lesson 4 and the receiver from lesson 5 pass every test on your laptop. Then you deploy at the customer and it fails. We reproduced the most common version of this. The same connector code, run with two environment files:</p>
<pre class="snip"># dev.env
TICKETING_BASE_URL=http://127.0.0.1:18761
HTTP_TIMEOUT_S=2
# prod.env
TICKETING_BASE_URL=https://localhost:18762
HTTP_TIMEOUT_S=2</pre>
<div class="tbl"><table><thead><tr><th>Run</th><th>Result</th><th>Time</th></tr></thead><tbody><tr><td>dev.env</td><td><b>OK</b> <code>300 members</code></td><td>0.08 s</td></tr><tr><td>prod.env</td><td><b>FAIL</b> <code>ssl.SSLCertVerificationError: [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: unable to get local issuer certificate (_ssl.c:1001)</code></td><td>0.01 s</td></tr><tr><td>prod.env + CA_BUNDLE (fix 1)</td><td><b>FAIL</b> <code>builtins.TimeoutError: The read operation timed out</code></td><td>2.0 s</td></tr><tr><td>prod.env + CA_BUNDLE + HTTP_TIMEOUT_S=10 (fix 2)</td><td><b>OK</b> <code>300 members</code></td><td>7.29 s</td></tr></tbody></table></div>
<p>Same code, two fixes, neither of them in the code. Prod used HTTPS with a certificate issued by the club's own internal certificate authority, which our machine did not trust. Once trusted, prod's ticketing database turned out to be much slower than the dev mock: 2.4 seconds per page, against a 2-second timeout copied from dev.</p>
<p>An environment is everything around your code: network path, DNS, certificates, proxies, environment variables, data volume, clocks. "Works in dev, fails in prod" almost always means one of these differs. The skill is finding which one quickly and without guessing.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 400" role="img" aria-label="Works in dev, fails in prod: the same connector with two environment files, the layer-by-layer walk, and the two fixes"><g data-s="1"><use href="#i-gear" x="24" y="20" width="44" height="44" class="ico"/><text class="t-l" x="46" y="84" text-anchor="middle">Same code</text><path class="ln" d="M 80 62 L 126 32"/><rect class="n" x="130" y="10" width="200" height="44" rx="10"/><text class="t-b" x="142" y="29">dev.env</text><text class="t-m" x="142" y="46">http://127.0.0.1:18761</text><path class="ar" d="M 330 32 L 366 32"/><rect class="n-ok" x="370" y="10" width="338" height="44" rx="10"/><text class="t-b" x="382" y="29">OK · 300 members · 0.08 s</text><text class="t-s" x="382" y="46">plain HTTP, timeout 2 s</text></g><g data-s="2"><path class="ln" d="M 80 62 L 126 86"/><rect class="n" x="130" y="64" width="200" height="44" rx="10"/><text class="t-b" x="142" y="83">prod.env</text><text class="t-m" x="142" y="100">https://localhost:18762</text><path class="ar" d="M 330 86 L 366 86"/><rect class="n-warn" x="370" y="64" width="338" height="44" rx="10"/><text class="t-b" x="382" y="83">FAIL · 0.01 s · CERTIFICATE_VERIFY_FAILED</text><text class="t-s" x="382" y="100">unable to get local issuer certificate</text></g><g data-s="3"><text class="t-b" x="16" y="150">Walk the layers in prod, one tool at a time</text><rect class="n-ok" x="16" y="166" width="164" height="86" rx="10"/><text class="t-l" x="28" y="190">DNS</text><text class="t-m" x="28" y="212">localhost → 127.0.0.1</text><text class="t-s" x="28" y="230">same as dev</text><path class="ar" d="M 180 209 L 189 209"/><rect class="n-ok" x="192" y="166" width="164" height="86" rx="10"/><text class="t-l" x="204" y="190">TCP</text><text class="t-m" x="204" y="212">connect 0.0 ms</text><text class="t-s" x="204" y="230">same as dev</text></g><g data-s="4"><path class="ar" d="M 356 209 L 365 209"/><rect class="n-warn" x="368" y="166" width="164" height="86" rx="10"/><text class="t-l" x="380" y="190">TLS</text><text class="t-m" x="380" y="212">verify code 21</text><text class="t-s" x="380" y="230">issuer: Riverside</text><text class="t-s" x="380" y="245">Internal Root CA</text></g><g data-s="5"><rect class="n-ai" x="16" y="276" width="320" height="44" rx="10"/><text class="t-b" x="28" y="295">Fix 1: trust the club's CA</text><text class="t-m" x="28" y="312">CA_BUNDLE</text><path class="ar" d="M 336 298 L 366 298"/><rect class="n-warn" x="370" y="276" width="338" height="44" rx="10"/><text class="t-b" x="382" y="295">FAIL · TimeoutError · 2.0 s</text><text class="t-s" x="382" y="312">The read operation timed out</text></g><g data-s="6"><path class="ar" d="M 532 209 L 541 209"/><rect class="n-fde" x="544" y="166" width="164" height="86" rx="10"/><text class="t-l" x="556" y="190">HTTP</text><text class="t-m" x="556" y="212">first byte 2.4 s</text><text class="t-s" x="556" y="230">starttransfer 2.405160s</text><text class="t-s" x="556" y="245">timeout was 2 s</text></g><g data-s="7"><rect class="n-ai" x="16" y="336" width="320" height="44" rx="10"/><text class="t-b" x="28" y="355">Fix 2: a longer timeout</text><text class="t-m" x="28" y="372">HTTP_TIMEOUT_S=10</text><path class="ar" d="M 336 358 L 366 358"/><rect class="n-ok" x="370" y="336" width="338" height="44" rx="10"/><text class="t-b" x="382" y="355">OK · 300 members · 7.29 s</text><text class="t-s" x="382" y="372">two fixes, neither of them in the code</text></g></svg>`, steps: ["The same connector code runs with two environment files. With dev.env (plain HTTP to 127.0.0.1:18761, timeout 2 s) it synced 300 members in 0.08 s.", "With prod.env (HTTPS to localhost:18762) it failed in 0.01 s with CERTIFICATE_VERIFY_FAILED: unable to get local issuer certificate. Read that error exactly: it is about who issued the certificate.", "Walk the layers and stop at the first one that fails. DNS gives the same answer as in dev (127.0.0.1) and the TCP connect takes 0.0 ms in both places: the network is fine.", "TLS fails. openssl s_client returns verify code 21, and the certificate's issuer is CN=Riverside Internal Root CA: the club's own certificate authority, which our machine does not trust. With the club's CA file, openssl says 0 (ok).", "Fix 1, one change: give the connector the club's CA certificate (CA_BUNDLE). The run now gets past TLS but fails with TimeoutError after 2.0 s. A new error is new information, not a failed fix.", "The next layer, HTTP: curl's timings show the TLS handshake done in milliseconds but the first byte of the response after 2.405160 s. Prod's database takes 2.4 s per page, against a 2 s timeout copied from dev.", "Fix 2: HTTP_TIMEOUT_S=10 for this endpoint. Result: 300 members in 7.29 s. Same code, two fixes, both in the environment."], cap: "The real dev-vs-prod run: walk DNS, TCP, TLS and HTTP in order, change one thing at a time, and each fix uncovers the next difference." },
      how: `<h4>Step 1: read the exact error</h4>
<p><code>CERTIFICATE_VERIFY_FAILED … unable to get local issuer certificate</code> is precise. It means TLS (the encryption layer under HTTPS) connected, the server sent a certificate, and our client could not find who issued it among the certificate authorities it trusts. It is not a DNS problem, not a firewall, not our code.</p>
<h4>Step 2: diff the environments, as data</h4>
<p>A small <code>diag()</code> function prints every fact the connector depends on. Run in both places:</p>
<div class="tbl"><table><thead><tr><th>Fact</th><th>dev</th><th>prod</th></tr></thead><tbody><tr><td><code>base_url</code></td><td>http://127.0.0.1:18761</td><td>https://localhost:18762</td></tr><tr><td><code>dns</code></td><td>127.0.0.1 -&gt; 127.0.0.1</td><td>localhost -&gt; 127.0.0.1</td></tr><tr><td><code>tcp_connect</code></td><td>0.0 ms</td><td>0.0 ms</td></tr><tr><td><code>tls_verify</code></td><td>(n/a: plain HTTP)</td><td><b>FAILED: unable to get local issuer certificate</b></td></tr><tr><td><code>cert_subject</code></td><td>(n/a: plain HTTP)</td><td>CN=localhost,O=Riverside FC</td></tr><tr><td><code>cert_issuer</code></td><td>(n/a: plain HTTP)</td><td>CN=Riverside Internal Root CA,O=Riverside FC</td></tr><tr><td><code>cert_expires</code></td><td>(n/a: plain HTTP)</td><td>2027-01-21</td></tr><tr><td><code>ca_bundle</code></td><td>(system default)</td><td>(system default)</td></tr><tr><td><code>proxy_env</code></td><td>(none)</td><td>(none)</td></tr><tr><td><code>timeout</code></td><td>2 s</td><td>2 s</td></tr><tr><td><code>clock_utc</code></td><td>2026-12-22T12:51:43Z</td><td>2026-12-22T12:51:43Z</td></tr></tbody></table></div>
<p>The table makes it obvious: same DNS, both reachable in under a millisecond, but prod's certificate was issued by <code>CN=Riverside Internal Root CA,O=Riverside FC</code>.</p>
<h4>Step 3: test one layer at a time with standard tools</h4>
<p>Each tool answers one question. <code>openssl s_client</code> shows the TLS layer alone; <code>curl -w</code> times each phase of one request:</p>
<pre class="snip">$ openssl s_client -connect localhost:18762 -servername localhost
subject=O = Riverside FC, CN = localhost
issuer=O = Riverside FC, CN = Riverside Internal Root CA
Verify return code: 21 (unable to verify the first certificate)
$ openssl s_client -connect localhost:18762 -servername localhost -CAfile pki/ca.pem
Verify return code: 0 (ok)
$ curl -sS https://localhost:18762/v1/members?page=1
curl: (60) SSL certificate problem: unable to get local issuer certificate
$ curl -s -o /dev/null --cacert pki/ca.pem -w "..." https://localhost:18762/v1/members?page=1
time_connect=0.000180s time_appconnect=0.004181s time_starttransfer=2.405160s http=200</pre>
<p>Without the CA file, openssl says return code 21; with the club's CA file, 0 (ok). Curl's timing then shows the second problem before we hit it: the TLS handshake (<code>time_appconnect</code>) is done in milliseconds, but the first byte of the response (<code>time_starttransfer</code>) takes 2.4 s. That is the server thinking, not the network.</p>
<h4>Step 4: change one thing, then verify</h4>
<p>Fix 1: give the connector the club's CA certificate (<code>CA_BUNDLE</code>), so it trusts exactly that issuer as well as the normal ones. The run then failed with <code>TimeoutError</code> after 2.0 s. Fix 2: timeout 10 s for this endpoint. Result: 300 members in 7.29 s. One change at a time, so you know which change fixed what.</p>`,
      flow: { title: "Runbook: works in dev, fails in prod", steps: [
        { t: "Capture the exact error", d: "Full message, timestamp, request ID, which environment and which build. 'It doesn't work' is not an error." },
        { t: "Diff the environment as data", d: "Run the same diag command in both places: URL, DNS answer, TCP connect time, TLS verify result and issuer, proxy variables, timeouts, clock. Put the outputs side by side." },
        { t: "Walk the layers", d: "DNS (dig/getaddrinfo) → TCP (connect) → TLS (openssl s_client) → HTTP (curl -v, curl -w timings) → application. Stop at the first layer that fails." },
        { t: "Form one hypothesis", d: "Example: 'prod's certificate is signed by an internal CA our trust store lacks'. It must explain the exact error." },
        { t: "Change one thing", d: "Add the CA bundle. Re-run. If a new error appears, it is new information, not a failed fix." },
        { t: "Fix the cause properly", d: "Trust the customer's CA via configuration. Never ship verify=False. Make timeouts per environment and per endpoint." },
        { t: "Prevent a repeat", d: "Add the check to the install preflight and the customer onboarding checklist ('send us your internal CA bundle')." }
      ] },
      deep: `<h4>The usual differences, and the one-line check for each</h4>
<div class="tbl"><table><thead><tr><th>Difference</th><th>Symptom</th><th>Check</th></tr></thead><tbody>
<tr><td>Private certificate authority, or a TLS-inspecting proxy that re-signs traffic</td><td>certificate verify failed</td><td><code>openssl s_client -connect host:443</code>, read <code>issuer=</code></td></tr>
<tr><td>The server demands a client certificate (mutual TLS)</td><td><code>alert certificate required</code> or <code>alert unknown ca</code>, often on the first read</td><td><code>openssl s_client</code>: look for <code>Requested Signature Algorithms</code> (section below)</td></tr>
<tr><td>Outbound traffic must go through a proxy</td><td>connect timeout to the internet only</td><td><code>env | grep -i proxy</code>; does your HTTP client honour <code>HTTPS_PROXY</code> and <code>NO_PROXY</code>?</td></tr>
<tr><td>Split DNS: the name resolves differently inside</td><td>wrong IP, or "name not known"</td><td><code>getaddrinfo</code> or <code>dig</code> from inside the pod</td></tr>
<tr><td>Data volume</td><td>read timeouts, memory kills</td><td><code>curl -w</code> time_starttransfer; row counts</td></tr>
<tr><td>Clock skew</td><td>JWT "not yet valid" or expired; webhook timestamps rejected</td><td>compare <code>date -u</code> with a trusted source; lessons 1 and 5 showed the leeway and tolerance windows</td></tr>
<tr><td>A missing or differently named environment variable</td><td>defaults silently used</td><td>print effective config at startup (without secrets)</td></tr>
<tr><td>Firewall or network policy</td><td>connect timeout, not refused</td><td>TCP connect test; ask for the egress rules</td></tr>
</tbody></table></div>
<h4>Trust stores differ per language</h4>
<p>"Add the CA" is done differently depending on the client. Python's <code>ssl</code> module uses the system store plus any <code>cafile</code> you pass; the <code>requests</code> library uses its own bundled list unless you set <code>REQUESTS_CA_BUNDLE</code>; Go reads the system store and honours <code>SSL_CERT_FILE</code>; Java uses its own keystore. That is why one service at a customer works and its neighbour fails with the same certificate.</p>
<h4>Why not just turn verification off</h4>
<p><code>verify=False</code> makes the error disappear and makes the connection trivially interceptable by anyone on the path. It also tends to survive into production forever. Mounting the customer's CA, as lesson 8's Helm chart does with <code>SSL_CERT_FILE</code>, is the same amount of work.</p>
<h4>Mutual TLS: when the customer checks your certificate too</h4>
<p>In normal TLS only the server shows a certificate and the client checks it. In <b>mutual TLS</b> (mTLS) the server also asks the client for a certificate, and refuses the connection unless a certificate authority it trusts issued it. Banks, hospitals and on-prem partner APIs use it for system-to-system calls: the certificate is the caller's identity, instead of or as well as an API key. A <b>client certificate</b> is an ordinary certificate marked for "client authentication"; its private key stays on your side.</p>
<p>We reproduced it on this machine: a local CA standing in for the club's ("Riverside Partner CA"), a Python HTTPS server that requires a client certificate, and three calls from our connector:</p>
<pre class="snip">no client certificate          -> FAIL SSLError: [SSL: TLSV13_ALERT_CERTIFICATE_REQUIRED] tlsv13 alert certificate required (_ssl.c:2571)
cert from our self-made CA     -> FAIL SSLError: [SSL: TLSV1_ALERT_UNKNOWN_CA] tlsv1 alert unknown ca (_ssl.c:2571)
cert issued by the club's CA   -> HTTP 200 {"caller": "scout-connector", "org": "Scout AI Ltd", "members": 300}</pre>
<p>Both errors are messages <i>from the server</i>, TLS alerts defined in the TLS 1.3 spec (RFC 8446). <code>certificate required</code>: you sent no certificate. <code>unknown ca</code>: you sent one, but the server does not trust whoever issued it. Notice the direction is reversed from the start of this lesson: there, <i>our</i> client did not trust <i>their</i> CA; here, <i>their</i> server does not trust <i>ours</i>. With TLS 1.3 the client often learns this only on its first read, so it looks like the request failed rather than the handshake. On success the server knows exactly who called: the handler read <code>scout-connector</code> from the verified certificate.</p>
<p>The same with curl, the quickest way to test from a customer's machine:</p>
<pre class="snip">$ curl -sS --cacert pki/ca.pem https://localhost:18764/v1/members/count
curl: (56) OpenSSL SSL_read: OpenSSL/3.0.13: error:0A00045C:SSL routines::tlsv13 alert certificate required, errno 0
$ curl -sS --cacert pki/ca.pem --cert pki/client.pem --key pki/client.key https://localhost:18764/v1/members/count
{"caller": "scout-connector", "org": "Scout AI Ltd", "members": 300}</pre>
<p>To find out whether a server wants a client certificate at all, run <code>openssl s_client -connect host:port</code>. When it does, the output contains <code>Requested Signature Algorithms</code> and, if the server lists them, <code>Acceptable client certificate CA names</code> (against an openssl test server in our run: <code>O = Riverside FC, CN = Riverside Partner CA</code>). Against a plain TLS server those lines are absent.</p>
<p>The code is a few lines on each side:</p>
<pre class="snip"># client (our connector): trust their server, present our certificate
ctx = ssl.create_default_context(cafile="pki/ca.pem")
ctx.load_cert_chain("pki/client.pem", "pki/client.key")
conn = http.client.HTTPSConnection("localhost", 18764, context=ctx)

# server (the customer's side, or your local mock of it)
ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
ctx.load_cert_chain("pki/server.pem", "pki/server.key")
ctx.load_verify_locations("pki/ca.pem")    # accept client certificates from this CA only
ctx.verify_mode = ssl.CERT_REQUIRED          # no client certificate, no connection</pre>
<p><b>When it matters, and the practical parts.</b> The integration spec says "client certificate" or "mTLS", or a partner API fails with one of the two alerts above. The customer usually issues your certificate from a certificate signing request (CSR) you send: you generate the private key and it never leaves your side. Keep the key in the secret manager and mount it the way lesson 8 mounts the CA bundle. Client certificates expire (ours was issued for 30 days), so monitor the expiry date and rehearse renewal before it happens on a match night. If a load balancer in front of the service terminates TLS, the certificate check happens there and the app only sees a forwarded header, so ask where the check is done. You do not need mTLS when the customer is happy with OAuth client credentials (lesson 1) over normal TLS.</p>
<h4>Connection refused vs timeout</h4>
<p>"Refused" means a machine answered and nothing listens on that port (wrong port, service down). "Timed out" means nothing answered at all, usually a firewall silently dropping packets. The difference tells you whom to ask: the app owner or the network team.</p>`,
      prod: `<ul>
<li><b>Ship the diag command inside your product</b> (<code>yourapp diag</code> or an admin endpoint) so the customer's engineer can run it and paste the output. It must never print secrets.</li>
<li><b>Ask for the network facts in onboarding</b>: internal CA bundle, whether they require a client certificate (and who issues and renews it), proxy address, egress rules, DNS names, expected data volume.</li>
<li><b>Keep a debug pod image</b> with curl, openssl and dig that you are allowed to run in their cluster.</li>
<li><b>Write down what you changed</b> and why, in the ticket and the install notes, so the next environment is faster.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I start from the exact error, then diff the two environments as data with a diag command: DNS, TCP, TLS issuer, proxies, timeouts, clock. I walk the layers with openssl and curl timings and change one thing at a time. In a reproduction I did, prod failed first on a private CA, fixed by mounting their CA bundle, not by disabling verification, and then on a timeout because prod pages took 2.4 seconds against a 2-second timeout."</div>
<p><b>Next:</b> here the failure was loud and repeatable. The harder case is a bug the customer sees and you cannot reproduce at all.</p>`,
      code: [
        { t: "The connector and the diag function from the run", lang: "Python", src: String.raw`def fetch_all(env):
    """The connector. Everything environment-specific comes from env, nothing is hard-coded."""
    u = urllib.parse.urlsplit(env["TICKETING_BASE_URL"])
    timeout = float(env["HTTP_TIMEOUT_S"])
    if u.scheme == "https":
        ctx = ssl.create_default_context(cafile=env.get("CA_BUNDLE"))   # system trust store + optional CA
        conn = http.client.HTTPSConnection(u.hostname, u.port, timeout=timeout, context=ctx)
    else:
        conn = http.client.HTTPConnection(u.hostname, u.port, timeout=timeout)
    rows, page = [], 1
    while page:
        conn.request("GET", "/v1/members?page=" + str(page))
        body = json.loads(conn.getresponse().read())
        rows += body["data"]
        page = body["next_page"]
    return rows` + "\n\n" + String.raw`def diag(env):
    """Print every fact about the environment the connector depends on, one line each."""
    u = urllib.parse.urlsplit(env["TICKETING_BASE_URL"])
    port = u.port or (443 if u.scheme == "https" else 80)
    out = [("base_url", env["TICKETING_BASE_URL"]),
           ("dns", u.hostname + " -> " + socket.getaddrinfo(u.hostname, port)[0][4][0])]
    t = time.perf_counter()
    s = socket.create_connection((u.hostname, port), timeout=3)
    out.append(("tcp_connect", str(round((time.perf_counter() - t) * 1000, 1)) + " ms"))
    if u.scheme == "https":
        ctx = ssl.create_default_context(cafile=env.get("CA_BUNDLE"))
        try:
            ss = ctx.wrap_socket(s, server_hostname=u.hostname)
            out.append(("tls_verify", "OK (" + ss.version() + ")"))
            ss.close()
        except ssl.SSLCertVerificationError as e:
            out.append(("tls_verify", "FAILED: " + e.verify_message))
        pem = ssl.get_server_certificate((u.hostname, port))          # fetch only, for inspection
        cert = x509.load_pem_x509_certificate(pem.encode())
        out += [("cert_subject", cert.subject.rfc4514_string()), ("cert_issuer", cert.issuer.rfc4514_string()),
                ("cert_expires", cert.not_valid_after_utc.strftime("%Y-%m-%d"))]
    else:
        s.close()
    out.append(("ca_bundle", env.get("CA_BUNDLE", "(system default)")))
    out.append(("proxy_env", ", ".join(k + "=" + os.environ[k] for k in ("HTTPS_PROXY", "HTTP_PROXY", "NO_PROXY")
                                       if k in os.environ) or "(none)"))
    out.append(("timeout", env["HTTP_TIMEOUT_S"] + " s"))
    out.append(("clock_utc", time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())))
    return out` }
      ],
      quiz: [
        { q: "The error is 'CERTIFICATE_VERIFY_FAILED: unable to get local issuer certificate' only at the customer. Most likely cause?", o: ["DNS points to the wrong server", "The server's certificate is issued by a CA (often a private internal one) that your client does not trust", "The server is down", "Your token expired"], a: 1, why: "The TLS handshake reached the certificate check, so DNS and TCP worked. openssl s_client showed issuer 'Riverside Internal Root CA'." },
        { q: "What is the right fix for that error?", o: ["Set verify=False", "Add the customer's CA certificate to the client's trust configuration", "Switch to plain HTTP", "Retry with backoff"], a: 1, why: "Trusting exactly their CA keeps protection against interception. Disabling verification or using HTTP removes it; retries cannot fix a trust problem." },
        { q: "curl shows time_appconnect = 0.004 s and time_starttransfer = 2.41 s. Where is the time going?", o: ["DNS", "The TLS handshake", "The server processing the request before sending the first byte", "Your client parsing JSON"], a: 2, why: "TLS finished at 4 ms; the remaining time is between sending the request and the first byte of the response, which is server work." },
        { q: "A partner API answers your connector with 'tlsv1 alert unknown ca'. What does it mean?", o: ["Your client does not trust the server's certificate", "The server asked for a client certificate, you sent one, and the server does not trust the CA that issued it", "You sent no client certificate at all", "The server's certificate has expired"], a: 1, why: "It is an alert sent by the server about your certificate. In the run, a certificate from our self-made CA got 'unknown ca'; no certificate got 'certificate required'; one issued by the club's CA got HTTP 200." }
      ]
    },
    {
      t: "Debugging a bug the client reports that you cannot reproduce",
      zero: `<p>In the last lesson the failure was loud: every run in prod failed with the same error. This one is quiet. Riverside's membership team writes: "Some new members never show up in the assistant. Not always the same ones. There are no errors." Our test loads 50 members and syncs them, and it passes every time:</p>
<pre class="snip">unit test: source 50, synced 50</pre>
<p>So we added two things: structured logs for every sync (what we asked for, what came back, the checkpoint we saved), and a reconciliation that compares the IDs on both sides. Then we ran the connector for 20 seconds while new members were being written, as they are in production. Result: the source had <b>63</b> members, we had <b>49</b>. Missing: 1006, 1007, 1017, 1023, 1028, 1031, 1032, 1037, 1040, 1041, 1042, 1047, 1054, 1055.</p>
<p>Joining each missing member with the sync logs gave the same pattern every time:</p>
<div class="tbl"><table><thead><tr><th>Missing member</th><th>updated_at (Unix s)</th><th>Sync that set checkpoint = that second</th><th>Sync read at</th><th>Member written at</th><th>Written after the read by</th></tr></thead><tbody><tr><td>1006</td><td>1797943941</td><td>2</td><td>…941.588</td><td>…941.751</td><td>+163 ms</td></tr><tr><td>1007</td><td>1797943941</td><td>2</td><td>…941.588</td><td>…941.774</td><td>+186 ms</td></tr><tr><td>1017</td><td>1797943943</td><td>4</td><td>…943.591</td><td>…943.841</td><td>+250 ms</td></tr><tr><td>1023</td><td>1797943947</td><td>8</td><td>…947.597</td><td>…947.867</td><td>+270 ms</td></tr><tr><td>1028</td><td>1797943948</td><td>9</td><td>…948.599</td><td>…948.942</td><td>+343 ms</td></tr><tr><td>1031</td><td>1797943949</td><td>10</td><td>…949.601</td><td>…949.779</td><td>+178 ms</td></tr><tr><td>…</td><td></td><td></td><td></td><td></td><td>and 8 more, same pattern</td></tr></tbody></table></div>
<p>Every missing member was written in the <b>same second</b> as a sync, but a fraction of a second <b>after</b> that sync read the data. The connector saved "I have everything up to second T", and the next sync asked for rows updated <b>after</b> T. Those rows have <code>updated_at = T</code>, so they are never returned.</p>
<p>The bug depends on timing (a write landing in the wrong fraction of a second) and on data (the API stores time to the whole second). That is why the static test could never show it.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 444" role="img" aria-label="The quiet bug: members written in the same second as a sync, but after its read, are skipped by the next sync"><g data-s="1"><use href="#i-person" x="16" y="8" width="40" height="40" class="ico"/><text class="t-l" x="64" y="26">“Some new members never show up. No errors.”</text><text class="t-n" x="64" y="46">Riverside's membership team</text><rect class="n-ok" x="16" y="60" width="330" height="36" rx="10"/><text class="t-b" x="28" y="83">Unit test: source 50, synced 50</text></g><g data-s="2"><rect class="n-warn" x="366" y="60" width="338" height="36" rx="10"/><text class="t-b" x="378" y="83">20 s live run: source 63, synced 49</text><text class="t-n" x="692" y="83" text-anchor="end">14 missing</text></g><g data-s="3"><path class="ln" d="M 90 318 L 700 318"/><path class="ln" d="M 110 313 L 110 323"/><text class="t-s" x="110" y="338" text-anchor="middle">T = 1797943941</text><path class="ln" d="M 530 313 L 530 323"/><text class="t-s" x="530" y="338" text-anchor="middle">T+1</text><rect class="zone" x="110" y="126" width="420" height="180" rx="6"/><text class="t-s" x="320" y="358" text-anchor="middle">every row written in this second gets updated_at = T</text><rect class="bar-ok" x="201.02" y="164" width="12" height="12" rx="6"/><text class="t-m" x="219.02" y="174">1003 @0.231</text><rect class="bar-ok" x="213.62" y="190" width="12" height="12" rx="6"/><text class="t-m" x="231.62" y="200">1004 @0.261</text><rect class="bar-ok" x="342.56" y="216" width="12" height="12" rx="6"/><text class="t-m" x="336.56" y="226" text-anchor="end">1005 @0.568</text></g><g data-s="4"><path class="ar" d="M 356.96 120 L 356.96 314"/><text class="t-n" x="362.96" y="114" text-anchor="middle">sync 2 reads at T+0.588</text><rect class="n-ai" x="366.96" y="134" width="120" height="24" rx="6"/><text class="t-m" x="426.96" y="150" text-anchor="middle">checkpoint = T</text></g><g data-s="5"><rect class="bar-warn" x="419.42" y="242" width="12" height="12" rx="6"/><text class="t-m" x="437.42" y="252">1006 @0.751</text><rect class="bar-warn" x="429.08" y="268" width="12" height="12" rx="6"/><text class="t-m" x="447.08" y="278">1007 @0.774</text><text class="t-n" x="538" y="252">+163 ms</text><text class="t-n" x="538" y="278">+186 ms</text></g><g data-s="6"><path class="ar-w" d="M 600 120 L 600 314"/><text class="t-n" x="600" y="114" text-anchor="middle">sync 3 asks updated_at &gt; T</text><text class="t-s" x="608" y="180">1006, 1007:</text><text class="t-s" x="608" y="196">updated_at = T,</text><text class="t-s" x="608" y="212">never returned</text></g><g data-s="7"><rect class="n-ok" x="16" y="384" width="688" height="52" rx="10"/><text class="t-b" x="28" y="405">Fix: ask for updated_at &gt; checkpoint − 2 s, and upsert by id</text><text class="t-m" x="28" y="424">same 20 s run: source 63, synced 63, missing 0 · cost: 179 rows read instead of 49</text></g></svg>`, steps: ["Riverside reports: some new members never show up, not always the same ones, no errors. Our unit test loads 50 members and syncs all 50, every time.", "So we added structured logs and a reconciliation that compares IDs on both sides, and ran the connector for 20 seconds while members were being written. Source 63, synced 49: 14 missing.", "Joining the missing IDs with the logs points at one second, T = 1797943941. The API stores time to the whole second, so every row written in that second gets updated_at = T. Members 1003, 1004 and 1005 were written early in it.", "Sync 2 read the data at T+0.588 and got those rows. It then saved its checkpoint: \"I have everything up to second T\".", "But members 1006 and 1007 were written later in the same second, 163 ms and 186 ms after that read. Their updated_at is also T.", "Sync 3 asks for rows with updated_at greater than T. 1006 and 1007 have updated_at equal to T, so they are never returned. No error, just missing rows.", "The fix: re-read a small overlap (updated since checkpoint − 2 s) and rely on upsert by id to make repeats harmless. The same 20-second run then gave source 63, synced 63, missing 0, at the cost of reading 179 rows instead of 49."], cap: "One real second from the run: rows written after sync 2's read but inside the checkpoint second are skipped by a strictly-greater-than query, until the overlap fix." },
      how: `<h4>A method for "cannot reproduce"</h4>
<ol>
<li><b>Get concrete examples.</b> Ask for three member IDs and roughly when they joined. "Some members" cannot be debugged; IDs can.</li>
<li><b>Log at the boundaries, as fields.</b> For each sync: <code>since</code>, read time, rows returned, new rows, checkpoint saved. Structured fields (JSON or key=value) can be filtered and joined; sentences cannot. Our first log line looked like this:<pre class="snip">{"sync": 2, "since": 0, "read_at": 1797943941.588, "returned": 5, "new": 5, "checkpoint_after": 1797943941}</pre></li>
<li><b>Reconcile counts.</b> Source count vs destination count turns "sometimes" into a number: 14 of 63 in 20 seconds.</li>
<li><b>Join the failures with the logs.</b> For each missing ID, find the sync around its timestamp. The table above is that join.</li>
<li><b>State a hypothesis that explains every example.</b> "Rows written in the checkpoint second after the read are skipped, because the query is strictly greater-than."</li>
<li><b>Write a deterministic reproduction.</b> Replace the clock with a fake one so timing is no longer luck: row A at 100.2 s, sync at 100.5 s, row B at 100.7 s, sync at 101.5 s. Buggy version: synced <code>["A"]</code>. It fails every time now, which means it can be fixed and tested.</li>
<li><b>Fix and prove it with the same tests.</b></li>
</ol>
<h4>The fix</h4>
<p>Re-read a small overlap: ask for rows updated since <code>checkpoint − 2 s</code>, and rely on upsert by id (lesson 4) to make the repeats harmless. Deterministic test: synced <code>["A", "B"]</code>. Re-running the same 20-second scenario: source 63, synced 63, missing 0. The cost: the API returned 179 rows in total instead of 49, because each sync re-reads the last two seconds.</p>`,
      deep: `<h4>Where "unreproducible" bugs come from</h4>
<ul>
<li><b>Timing</b>: same-second ties like this one, races between two workers, retries arriving out of order, a cache that expires between two reads.</li>
<li><b>Data</b>: one record shape your tests never had: an ID sent as a string, a null email, a date in another format (lesson 11 found three of these in five sample records), a name with a character your encoding breaks.</li>
<li><b>Environment</b>: the differences from lesson 6, which may only apply to some pods or some regions.</li>
<li><b>Scale</b>: only at volume, for example the per-key rate limit from lesson 4 when the customer runs a second job on the same key.</li>
<li><b>State</b>: a feature flag, a user's permissions, a stale cache entry, a long-lived session that predates a deploy.</li>
</ul>
<h4>Better fixes than the overlap</h4>
<p>The overlap is cheap and works when you can upsert. It is still a guess about how late a write can be. Better, if the API offers it: a <b>compound cursor</b> of <code>(updated_at, id)</code>, where the next query asks for "later second, or same second and higher ID"; or a server-issued change cursor, as in Microsoft Graph's delta queries. Higher timestamp precision makes ties rarer but does not remove them, because the write that commits last is not always the one with the latest timestamp. Whatever the fix, keep the reconciliation running: it is what would have caught this bug in week one instead of week six.</p>
<h4>Logging without drowning</h4>
<p>Log one structured line per unit of work (one per sync, one per request) with a correlation ID, and keep detailed per-row logs behind a flag you can switch on for one customer for an hour. Do not log personal data to find a bug; log IDs. Lesson 9 shows how quickly debug logging leaks.</p>`,
      prod: `<p><b>Talking to the customer while you investigate.</b> Acknowledge the report the same day and say what you are doing: "We can't reproduce this yet. We've added logging and a nightly comparison of member IDs. Could you send three member IDs that are missing and when they signed up?" Then report the count, the cause and the fix in plain words. Never say "works on my machine": to the customer it means "not my problem".</p>
<p><b>Repair the data too.</b> Fixing the cursor stops new misses; the members already missed need a one-off backfill, which the reconciliation provides.</p>
<div class="callout warn"><b>Pitfall:</b> closing the ticket after "adding more logging". Logging is how you find the cause, not the fix. Keep the ticket open until a deterministic test fails before the fix and passes after it.</div>
<div class="say"><b>Say it in an interview:</b> "I turn 'sometimes' into data: concrete IDs from the customer, structured logs at each boundary with correlation IDs, and a reconciliation that counts what's missing. Then I join the failures with the logs until one hypothesis explains all of them, and make it deterministic, for example with a fake clock. In one case missing members were all written in the same second as a sync's checkpoint but after its read; a two-second overlap with idempotent upserts fixed it, and the reconciliation stayed as a safety net."</div>
<p><b>Next:</b> the connector and receiver are correct. Now they have to run inside the customer's network, which may have no internet at all.</p>`,
      code: [
        { t: "The incremental sync (overlap=0 is the bug, overlap=2 the fix)", lang: "Python", src: String.raw`def sync_once(state, dest, log, overlap=0):
    """One incremental sync. overlap=0 is the buggy version; overlap=2 re-reads the last 2 seconds."""
    since = max(0, state["checkpoint"] - overlap)
    read_at = CLOCK()
    rows = json.loads(call("GET", API + "/v1/members?updated_since=" + str(since))["resp_body"])["data"]
    new = [r for r in rows if r["id"] not in dest]
    for r in rows:
        dest[r["id"]] = r                        # upsert by id, so re-reading is harmless
    if rows:
        state["checkpoint"] = max(r["updated_at"] for r in rows)
    state["n"] += 1
    log.append({"sync": state["n"], "since": since, "read_at": round(read_at, 3), "returned": len(rows),
                "new": len(new), "checkpoint_after": state["checkpoint"]})` },
        { t: "The deterministic reproduction with a fake clock", lang: "Python", src: String.raw`def deterministic_repro(overlap):
    """Fake clock: row A at 100.2 s, sync at 100.5 s, row B at 100.7 s, sync again at 101.5 s."""
    global CLOCK
    SOURCE.clear()
    t = {"now": 100.2}
    CLOCK = lambda: t["now"]
    dest, log, state = {}, [], {"checkpoint": 0, "n": 0}
    insert("A")
    t["now"] = 100.5; sync_once(state, dest, log, overlap)
    t["now"] = 100.7; insert("B")
    t["now"] = 101.5; sync_once(state, dest, log, overlap)
    CLOCK = time.time
    return {"synced": sorted(dest), "log": log}` }
      ],
      quiz: [
        { q: "A sync asks for rows with updated_at > checkpoint, and updated_at is stored to the second. Which rows can it miss?", o: ["Rows updated long ago", "Rows written in the checkpoint's second after the sync read the data", "Rows with the largest IDs", "None, as long as it runs often"], a: 1, why: "They have updated_at equal to the checkpoint, so strictly-greater excludes them forever. Running more often doesn't help; the run missed rows with syncs every second." },
        { q: "A customer reports a bug you can't reproduce. What is the most useful first request to them?", o: ["Ask them to try again", "Ask for concrete examples: IDs, times, what they expected and saw", "Ask for admin access to production", "Ask them to upgrade"], a: 1, why: "Concrete examples let you join failures with logs and data. Retrying proves nothing; access and upgrades come later, if at all." },
        { q: "Why replace the real clock with a fake one in the reproduction?", o: ["It runs faster", "It turns a timing-dependent failure into one that happens every run, so the fix can be tested", "Fake clocks are more accurate", "The API requires it"], a: 1, why: "With real time the bug appeared only when writes landed in an unlucky fraction of a second. The fake clock placed them there on purpose: buggy version synced only A, fixed version synced A and B." }
      ]
    },
    {
      t: "Deploying into customer environments: VPC, on-prem and air-gapped",
      zero: `<p>The services from lessons 4–7 now work. Riverside's security team adds one condition: nothing that touches member data may run outside the club's own data centre, and that network has <b>no internet access</b>. This is called an <b>air-gapped</b> environment. Our usual deploy (pull images from a public registry, call APIs on the internet) cannot work there.</p>
<p>So we built an <b>air-gap bundle</b> of the lesson 5 receiver and installed it as the customer would, with no registry. The real output:</p>
<pre class="snip">image_id sha256:982fd65b701b188f9a4c4e779d5e03ac231013295c64037f5219fd6e22647597
bundle_bytes 4932096
webhook-receiver-0.1.0.tar: OK
../chart/riverside-assistant/Chart.yaml: OK
Loaded image: vendor/webhook-receiver:0.1.0
vendor/webhook-receiver:0.1.0 982fd65b701b 13.6MB
smoke_test POST /webhooks/ticketing without signature -&gt; HTTP 401</pre>
<p>The image was built from an empty base (<code>FROM scratch</code>) holding one static Go binary. <code>docker save</code> wrote it to a 4.9 MB tar file. We deleted the image, checked the file against its SHA-256 checksum, loaded it back, and ran it: it answered 401 to an unsigned request, as lesson 5's receiver should.</p>
<p>Then we checked the Helm chart that installs it. A customer override file with three ordinary mistakes was rejected by the chart's schema before anything was installed:</p>
<ul><li><code>(top level): Additional properties are not allowed ('replicas' was unexpected)</code></li><li><code>image/digest: 'latest' does not match '^sha256:[a-f0-9]{64}$'</code></li><li><code>ticketing/baseUrl: 'http://ticketing.riversidefc.internal' does not match '^https://'</code></li></ul>
<p><b>Helm</b> is the standard package manager for Kubernetes: a chart is a set of templates plus default settings ("values"), and each customer supplies their own values file.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 450" role="img" aria-label="Air-gapped install of the webhook receiver: bundle built outside, carried in, checked, loaded and installed by a schema-checked Helm chart"><g data-s="1"><rect class="n" x="14" y="40" width="164" height="124" rx="10"/><use href="#i-gear" x="24" y="50" width="32" height="32" class="ico"/><text class="t-l" x="64" y="72">Vendor build</text><text class="t-s" x="26" y="98">FROM scratch + Go binary</text><text class="t-n" x="26" y="118">image 13.6MB</text><text class="t-n" x="26" y="136">tar 4.9 MB</text><text class="t-s" x="26" y="154">+ SHA256SUMS, chart</text></g><g data-s="2"><rect class="zone" x="200" y="10" width="510" height="432" rx="10"/><text class="t-s" x="214" y="30">Riverside FC data centre (no internet)</text><path class="ar-d" d="M 178 70 L 218 70"/><text class="t-s" x="26" y="184">→ carried in on approved media</text><rect class="n-ok" x="222" y="44" width="230" height="40" rx="8"/><text class="t-b" x="234" y="61">sha256 check</text><text class="t-m" x="234" y="77">webhook-receiver-0.1.0.tar: OK</text><rect class="n-warn" x="14" y="334" width="164" height="56" rx="10"/><text class="t-b" x="96" y="358" text-anchor="middle">Internet</text><text class="t-s" x="96" y="376" text-anchor="middle">no route from inside</text></g><g data-s="3"><path class="ar" d="M 337 84 L 337 94"/><rect class="n-fde" x="222" y="98" width="230" height="58" rx="8"/><text class="t-b" x="234" y="118">Internal registry</text><text class="t-s" x="234" y="134">registry.riversidefc.internal</text><text class="t-m" x="234" y="149">loaded 982fd65b701b</text></g><g data-s="4"><rect class="n-warn" x="472" y="44" width="224" height="112" rx="8"/><text class="t-b" x="484" y="64">Bad override: rejected</text><text class="t-s" x="484" y="80">before anything was installed</text><text class="t-m" x="484" y="102">'replicas' was unexpected</text><text class="t-m" x="484" y="120">digest 'latest': not sha256</text><text class="t-m" x="484" y="138">baseUrl http://: needs https://</text></g><g data-s="5"><rect class="zone" x="222" y="184" width="330" height="252" rx="8"/><text class="t-s" x="542" y="428" text-anchor="end">namespace riverside-ai</text><path class="ar" d="M 337 156 L 337 188"/><text class="t-s" x="345" y="174">pull by digest</text><rect class="n-ai" x="236" y="192" width="302" height="74" rx="10"/><text class="t-b" x="248" y="211">Deployment riverside-api ×2</text><text class="t-m" x="248" y="229">…@sha256:982fd65b701b…</text><text class="t-s" x="248" y="245">CA from ConfigMap (SSL_CERT_FILE)</text><text class="t-s" x="248" y="259">WEBHOOK_SECRET from a Secret</text></g><g data-s="6"><rect class="n-ok" x="236" y="278" width="302" height="52" rx="10"/><text class="t-b" x="248" y="298">NetworkPolicy riverside-egress</text><text class="t-m" x="248" y="318">DNS 53/udp · 10.20.4.0/24 :443</text><path class="ar" d="M 538 229 L 576 229"/><rect class="n" x="580" y="190" width="116" height="80" rx="10"/><text class="t-b" x="638" y="214" text-anchor="middle">Ticketing API</text><text class="t-s" x="638" y="234" text-anchor="middle">ticketing.</text><text class="t-s" x="638" y="248" text-anchor="middle">riversidefc.internal</text><text class="t-n" x="638" y="264" text-anchor="middle">10.20.4.0/24</text><path class="ar-w" d="M 236 312 L 182 352"/><text class="t-s" x="190" y="322" text-anchor="end">blocked</text></g><g data-s="7"><rect class="n-ok" x="236" y="342" width="302" height="52" rx="10"/><text class="t-b" x="248" y="362">Smoke test</text><text class="t-s" x="248" y="382">POST /webhooks/ticketing, no signature → HTTP 401</text></g></svg>`, steps: ["Outside the club, we build the lesson 5 receiver as an image from an empty base (FROM scratch) holding one static Go binary: 13.6MB. docker save writes it to a 4.9 MB tar file, shipped with SHA256SUMS and the Helm chart.", "The club's data centre has no internet, so the bundle is carried in on approved media. First check: the file against its SHA-256 checksum. webhook-receiver-0.1.0.tar: OK.", "The image is loaded into the club's internal registry, registry.riversidefc.internal. It is the same image as before: ID 982fd65b701b.", "Helm installs it from a chart plus the customer's values file. The chart's schema rejected an override with three ordinary mistakes before anything was installed: an unknown 'replicas' key, digest 'latest', and an http:// base URL.", "With Riverside's correct values the chart renders a Deployment, riverside-api, whose image is pinned by digest (sha256:982fd65b701b…), never by a tag. The club's CA comes from a ConfigMap (the lesson 6 fix made permanent) and the webhook secret from a Kubernetes Secret.", "A NetworkPolicy allows outbound DNS and HTTPS to 10.20.4.0/24, the ticketing system's network, and nothing else. Traffic to the internet is blocked.", "Smoke test: an unsigned POST to /webhooks/ticketing gets HTTP 401, exactly as lesson 5's receiver should."], cap: "The real air-gap bundle and the install rendered from the chart with Riverside's values: everything runs inside the club's network; only the checksummed bundle crosses in." },
      how: `<h4>Where your software can run</h4>
<div class="tbl"><table><thead><tr><th>Model</th><th>Where it runs</th><th>How updates arrive</th><th>What you need from the customer</th></tr></thead><tbody>
<tr><td>SaaS</td><td>Your cloud</td><td>You deploy</td><td>SSO, data agreement</td></tr>
<tr><td>SaaS with private connectivity</td><td>Your cloud, reached over the cloud provider's private network (on AWS, PrivateLink), never the public internet</td><td>You deploy</td><td>An endpoint in their VPC (virtual private cloud: their isolated network in the cloud)</td></tr>
<tr><td>Customer VPC</td><td>Their cloud account</td><td>You ship versions, they or you apply them</td><td>An IAM role (a permission set in their cloud's Identity and Access Management), a Kubernetes cluster or a Terraform workspace</td></tr>
<tr><td>On-prem</td><td>Their data centre</td><td>Bundles or their registry mirror</td><td>Cluster access, registry, DNS, certificates</td></tr>
<tr><td>Air-gapped</td><td>A network with no internet at all</td><td>Bundles carried in on approved media</td><td>All of the above, plus a transfer process</td></tr>
</tbody></table></div>
<h4>Where the model runs: "our data can't leave our cloud"</h4>
<p>The table above places <i>your</i> software. A regulated customer (a hospital, a bank) asks the same question about the LLM, usually in one sentence: "our data can't leave our cloud." The usual answer in 2026 is not to self-host a GPU model. It is to call a frontier model through the AI platform of the cloud the customer already uses, inside their own cloud account and region, over private networking, under the cloud agreement their lawyers have already signed.</p>
<div class="tbl"><table><thead><tr><th>Option</th><th>Where prompts are processed</th><th>What you set up</th><th>Pick it when</th></tr></thead><tbody>
<tr><td>Model provider's own API with a zero-data-retention agreement</td><td>The provider's infrastructure</td><td>Contract terms, region options, API keys</td><td>The customer will accept one new data processor</td></tr>
<tr><td><b>The model inside the customer's cloud:</b> Amazon Bedrock (AWS), Microsoft Foundry (Azure; called Azure AI Foundry until November 2025), Gemini Enterprise Agent Platform (Google Cloud; called Vertex AI until April 2026)</td><td>The cloud provider's AI service, in the region or geography the customer chooses; billed to their account</td><td>Private endpoint, processing location, retention settings, IAM permissions for named models</td><td>Most "can't leave our cloud" cases</td></tr>
<tr><td>Self-hosted open-weight model in their VPC or data centre</td><td>Their own GPUs</td><td>A serving engine, GPUs, scaling, upgrades (AI Module 7, lessons 6, 8 and 9)</td><td>Air-gapped networks, no approved cloud AI service, or steady high volume where owning GPUs pays</td></tr>
</tbody></table></div>
<p>Option 2 is not automatically compliant. Four things have to be configured and then shown to the customer's security team, and each cloud names them differently (from each provider's current documentation, December 2026):</p>
<ol>
<li><b>Private networking.</b> Calls must not cross the public internet. Bedrock: an interface VPC endpoint (AWS PrivateLink) for the runtime API. Foundry: a private endpoint for the Foundry resource, with public network access turned off. Google: a Private Service Connect endpoint, plus a VPC Service Controls perimeter, which blocks calls to the AI service from outside the customer's projects.</li>
<li><b>Where prompts are processed</b>, which is a different question from where data is stored. Bedrock: an in-Region call stays in that Region; a <i>geographic</i> cross-Region inference profile (model ids starting <code>eu.</code>, <code>us.</code> and so on) may route to other Regions in that geography; a <i>global</i> profile (<code>global.</code>) may route to any commercial Region. Foundry: the deployment type decides it. Standard deployments process in the resource's geography, Data Zone deployments anywhere inside a zone such as the EU, Global deployments in any geography where the model runs; stored data stays in the chosen geography in every case. Google: data at rest stays in the location you choose; check the listed exceptions for features such as grounding.</li>
<li><b>Retention.</b> All three say prompts are not used to train models without permission. What differs is what is kept, and for how long. Bedrock has a per-Region data retention mode; <code>none</code> means nothing is written to durable storage, and model providers never receive the content. But some newer models require AWS to retain prompts for review (up to 30 days) and are unavailable under <code>none</code> unless the account is approved for a zero-retention programme, so check each model. Foundry may store prompts flagged by abuse monitoring for human review, in the resource's geography, unless the customer is approved for modified abuse monitoring; Microsoft says that option will not be offered for models first released on or after 15 January 2027. Google caches prompts for up to 24 hours by default (turn it off per project for zero retention), and some features keep data whatever you set (Grounding with Google Search keeps query logs for up to 3 days); partner models served there have their own logging rules.</li>
<li><b>Identity.</b> The application calls the platform with the workload identity it already runs as (an IAM role, an Azure managed identity, a Google service account), never a long-lived API key in a config file, and the permission names the exact models allowed.</li>
</ol>
<p>Settings drift, so the check belongs in code. Our gateway refuses to start if any route breaks the customer's policy. Run against a sample config (illustrative routes; the check is the real output of the second code block):</p>
<pre class="snip">policy: allowed_geo=EU, require_zero_retention, require_private_network
bedrock-eu         PASS
bedrock-global     FAIL  global inference profile: may be processed in any commercial region
foundry-datazone   PASS
foundry-global     FAIL  Global deployment type: processed in any geography with the model;
                         abuse-monitoring storage on (needs approved modified abuse monitoring)
agentplatform-eu   FAIL  project caching on (up to 24 h): disable it for zero retention
selfhost-vllm      PASS
3 of 6 routes allowed; refusing to start with: ['bedrock-global', 'foundry-global', 'agentplatform-eu']</pre>
<p>Two of the three failures are the defaults people pick for capacity: a global profile or a Global deployment. That is the trade-off to explain: global routing gives more capacity and fewer 429s, at the cost of processing location. A hospital usually takes the geographic option and plans capacity for it.</p>
<p>The rest of your system does not change. The gateway from AI Module 7, lesson 2 points at a different base URL with a different authentication method. Model names and versions differ between a provider's own API and each cloud platform, so rerun your eval set on the exact model id before you switch. Self-hosting stays the answer for air-gapped sites and for customers whose policy rules out every managed AI service; AI Module 7, lesson 8 shows the cost arithmetic that decides it otherwise.</p>
<h4>The chart, rendered with Riverside's values</h4>
<p>Riverside's override file is short; everything else comes from the chart's defaults:</p>
<pre class="snip"># Riverside FC on-prem cluster with no internet egress (illustrative customer values)
image:
  registry: registry.riversidefc.internal
  repository: vendor/webhook-receiver
  digest: DIGEST_FROM_AIRGAP_BUNDLE
ticketing:
  baseUrl: https://ticketing.riversidefc.internal
  timeoutSeconds: 10
networkPolicy:
  enabled: true
  allowedCIDRs:
    - 10.20.4.0/24</pre>
<p>Rendering produced two Kubernetes objects: <code>apps/v1 Deployment riverside-api</code> and <code>networking.k8s.io/v1 NetworkPolicy riverside-egress</code>. The Deployment's image is pinned by digest (an exact content hash), never by a tag like <code>latest</code> that can change:</p>
<pre class="snip">image: registry.riversidefc.internal/vendor/webhook-receiver@sha256:982fd65b701b188f9a4c4e779d5e03ac231013295c64037f5219fd6e22647597</pre>
<p>Its environment variables are the ones lessons 5 and 6 needed: <code>ADDR</code>, <code>TICKETING_BASE_URL</code>, <code>HTTP_TIMEOUT_S</code>, <code>SSL_CERT_FILE</code>, <code>WEBHOOK_SECRET</code>. The webhook secret comes from a Kubernetes Secret, not the values file. The club's internal CA is mounted from a ConfigMap and named in <code>SSL_CERT_FILE</code>, which is the lesson 6 fix made permanent. The <b>NetworkPolicy</b> (a Kubernetes firewall rule for pods) allows outbound DNS and HTTPS to <code>10.20.4.0/24</code> (the ticketing system's network) and nothing else.</p>
<h4>What was checked, and how</h4>
<p>4 YAML files parsed. Default and Riverside values passed the chart's <code>values.schema.json</code> with 0 errors, using the same JSON Schema rules Helm applies at install. The templates were rendered with Go's <code>text/template</code>, the engine Helm is built on, and the rendered output parsed as valid YAML with the fields above.</p>`,
      deep: `<div class="callout warn"><b>Not executed here:</b> helm, terraform and kubeconform (a tool that checks manifests against the Kubernetes API schemas offline) are not installed on this machine, and there is no Kubernetes cluster, so <code>helm lint</code>, <code>helm template</code>, <code>kubectl apply --dry-run=server</code>, <code>terraform validate</code> and <code>terraform plan</code> were not run. The Terraform file below was written but not checked by any tool. Our Go renderer has none of Helm's Sprig functions (<code>quote</code>, <code>toYaml</code>, <code>default</code>), which is why the chart avoids them. Run the real tools before shipping.</div>
<h4>Terraform for the customer-VPC case</h4>
<p><b>Terraform</b> describes cloud resources as code and creates or changes them to match. For a customer who wants private access over AWS PrivateLink, the module runs in <i>their</i> account and reuses <i>their</i> VPC:</p>
<ul>
<li><code>data "aws_vpc"</code> and <code>data "aws_subnets"</code> <b>look up</b> the existing network and private subnets instead of creating new ones. Customers rarely let a vendor create networks.</li>
<li>A security group allows HTTPS only from the club's internal range.</li>
<li>An <code>aws_vpc_endpoint</code> of type <code>Interface</code> connects to our endpoint service privately. No internet gateway, no public IP.</li>
</ul>
<h4>What breaks in air-gapped installs</h4>
<ul>
<li><b>Anything that downloads at runtime</b>: model weights pulled from a hub on first start, licence checks, telemetry, a Python package installed in an entrypoint script. Find them by running the bundle once on a machine with networking disabled.</li>
<li><b>Image references</b>: every image must point at the customer's registry (<code>registry.riversidefc.internal</code>), by digest. One forgotten sidecar image from a public registry fails the install.</li>
<li><b>Proof of what you shipped</b>: checksums (our <code>SHA256SUMS</code>), a software bill of materials (SBOM: the list of every component and version inside), and signatures (for example with cosign) so the customer can verify the bundle came from you. A digest note: we pinned the local image ID because we had no registry; in a real install, pin the manifest digest the customer's registry reports after you push.</li>
<li><b>Time and certificates</b>: no public time servers or CA updates; you rely on theirs.</li>
<li><b>Support</b>: no remote access. Your diag command (lesson 6) must write a support bundle they can review and send.</li>
</ul>`,
      prod: `<ul>
<li><b>Write an install runbook</b> the customer's engineer can follow without you: prerequisites, values to fill in, commands, a smoke test, rollback.</li>
<li><b>Ship a preflight check</b> that verifies the prerequisites (registry reachable, CA mounted, DNS names resolve, egress to the ticketing system open) before installing anything.</li>
<li><b>Keep a support matrix</b>: which Kubernetes versions, which ingress controllers, which databases you have tested.</li>
<li><b>Version the values schema</b>; schema validation turns a two-hour failed install into a two-second error message, as the three mistakes above show.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I pick the model from the customer's constraints: SaaS, SaaS with PrivateLink, their VPC, on-prem or air-gapped. For air-gapped I ship a bundle with images pinned by digest, checksums, an SBOM and signatures, retarget every image at their registry, and remove anything that downloads at runtime. The Helm chart has a values schema so wrong overrides fail before install, a NetworkPolicy that allows only the egress we need, and mounts their CA instead of disabling TLS checks. When they say the data can't leave their cloud, I first offer the model through their own cloud's AI platform, Bedrock, Foundry or Google's Agent Platform, in their region over a private endpoint, with retention switched off and checked in code; self-hosting an open model is for air-gapped sites or very high steady volume."</div>
<p><b>Next:</b> before any of this is allowed to run, the customer's security team will send a questionnaire. The next lesson is about answering it with evidence.</p>`,
      code: [
        { t: "templates/deployment.yaml (Helm template)", lang: "YAML", src: String.raw`apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ .Release.Name }}-api
  namespace: {{ .Release.Namespace }}
  labels:
    app: {{ .Release.Name }}-api
spec:
  replicas: {{ .Values.replicaCount }}
  selector:
    matchLabels:
      app: {{ .Release.Name }}-api
  template:
    metadata:
      labels:
        app: {{ .Release.Name }}-api
    spec:
      securityContext:
        runAsNonRoot: true
        runAsUser: 65532
      containers:
        - name: api
          image: "{{ .Values.image.registry }}/{{ .Values.image.repository }}@{{ .Values.image.digest }}"
          ports:
            - containerPort: 8080
          env:
            - name: ADDR
              value: "0.0.0.0:8080"
            - name: TICKETING_BASE_URL
              value: "{{ .Values.ticketing.baseUrl }}"
            - name: HTTP_TIMEOUT_S
              value: "{{ .Values.ticketing.timeoutSeconds }}"
            - name: SSL_CERT_FILE
              value: /etc/customer-ca/ca.pem
            - name: WEBHOOK_SECRET
              valueFrom:
                secretKeyRef:
                  name: {{ .Values.webhook.secretName }}
                  key: secret
{{- if .Values.proxy.httpsProxy }}
            - name: HTTPS_PROXY
              value: "{{ .Values.proxy.httpsProxy }}"
            - name: NO_PROXY
              value: "{{ .Values.proxy.noProxy }}"
{{- end }}
          volumeMounts:
            - name: customer-ca
              mountPath: /etc/customer-ca
              readOnly: true
          resources:
            requests:
              cpu: {{ .Values.resources.cpu }}
              memory: {{ .Values.resources.memory }}
            limits:
              memory: {{ .Values.resources.memory }}
      volumes:
        - name: customer-ca
          configMap:
            name: {{ .Values.customerCA.configMap }}` },
        { t: "templates/networkpolicy.yaml", lang: "YAML", src: String.raw`{{- if .Values.networkPolicy.enabled }}
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: {{ .Release.Name }}-egress
  namespace: {{ .Release.Namespace }}
spec:
  podSelector:
    matchLabels:
      app: {{ .Release.Name }}-api
  policyTypes:
    - Egress
  egress:
    - ports:
        - protocol: UDP
          port: 53
{{- range .Values.networkPolicy.allowedCIDRs }}
    - to:
        - ipBlock:
            cidr: {{ . }}
      ports:
        - protocol: TCP
          port: 443
{{- end }}
{{- end }}` },
        { t: "terraform/main.tf (written, not run: terraform not installed)", lang: "HCL", src: String.raw`# Private connectivity from the customer's existing AWS VPC to the vendor's service over AWS PrivateLink.
# Runs in the CUSTOMER's account, reuses their VPC and subnets, creates no internet-facing resources.
terraform {
  required_version = ">= 1.6"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = ">= 5.0"
    }
  }
}

provider "aws" {
  region = var.region
}

variable "region" {
  type = string
}

variable "vpc_id" {
  type        = string
  description = "The customer's existing VPC (we never create one)"
}

variable "allowed_cidr" {
  type        = string
  description = "Only this internal range may reach the endpoint"
}

variable "endpoint_service_name" {
  type        = string
  description = "The vendor's PrivateLink endpoint service, shared with this account"
}

data "aws_vpc" "customer" {
  id = var.vpc_id
}

data "aws_subnets" "private" {
  filter {
    name   = "vpc-id"
    values = [var.vpc_id]
  }
  tags = {
    tier = "private"
  }
}

resource "aws_security_group" "assistant_endpoint" {
  name   = "riverside-assistant-endpoint"
  vpc_id = data.aws_vpc.customer.id

  ingress {
    description = "HTTPS from the club's internal range only"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = [var.allowed_cidr]
  }
}

resource "aws_vpc_endpoint" "assistant" {
  vpc_id              = data.aws_vpc.customer.id
  service_name        = var.endpoint_service_name
  vpc_endpoint_type   = "Interface"
  subnet_ids          = data.aws_subnets.private.ids
  security_group_ids  = [aws_security_group.assistant_endpoint.id]
  private_dns_enabled = false
}

output "endpoint_dns" {
  value = aws_vpc_endpoint.assistant.dns_entry[0].dns_name
}` },
        { t: "airgap/make_bundle.sh (run; output above)", lang: "Bash", src: String.raw`#!/bin/sh
# Build the image, export it to a tarball, checksum it, then prove it loads with no registry access.
set -e
cd "$(dirname "$0")"
cp ../../webhook/receiver ./receiver
docker build -q -t vendor/webhook-receiver:0.1.0 . > /dev/null
echo "image_id $(docker image inspect --format '{{.Id}}' vendor/webhook-receiver:0.1.0)"
docker save vendor/webhook-receiver:0.1.0 -o webhook-receiver-0.1.0.tar
sha256sum webhook-receiver-0.1.0.tar ../chart/riverside-assistant/Chart.yaml > SHA256SUMS
echo "bundle_bytes $(stat -c %s webhook-receiver-0.1.0.tar)"
# --- on the customer side (simulated here by deleting the image first) ---
docker rmi -f vendor/webhook-receiver:0.1.0 > /dev/null
sha256sum -c SHA256SUMS
docker load -i webhook-receiver-0.1.0.tar
docker image ls vendor/webhook-receiver --format '{{.Repository}}:{{.Tag}} {{.ID}} {{.Size}}'
# smoke test: run the loaded image and send one unsigned request (expect 401)
docker run -d --rm --name wh-smoke -e WEBHOOK_SECRET=demo-not-real -e ADDR=0.0.0.0:8080 -p 127.0.0.1:18781:8080 vendor/webhook-receiver:0.1.0 > /dev/null
sleep 1
curl -s -o /dev/null -w "smoke_test POST /webhooks/ticketing without signature -> HTTP %{http_code}\n" -X POST http://127.0.0.1:18781/webhooks/ticketing -d '{}'
docker stop wh-smoke > /dev/null
docker rmi -f vendor/webhook-receiver:0.1.0 > /dev/null
rm -f receiver` },
        { t: "terraform/bedrock_private.tf: the model inside the customer's AWS account (written, not run: needs a cloud account)", lang: "HCL", src: String.raw`# Private path from the customer's VPC to Bedrock: no internet gateway, no public IP.
resource "aws_vpc_endpoint" "bedrock_runtime" {
  vpc_id              = var.vpc_id
  service_name        = "com.amazonaws.eu-central-1.bedrock-runtime"
  vpc_endpoint_type   = "Interface"
  subnet_ids          = var.private_subnet_ids
  security_group_ids  = [aws_security_group.bedrock_endpoint.id]
  private_dns_enabled = true            # the normal SDK hostname now resolves to the private endpoint
}

# The app's role may call only the approved EU inference profile and the models it routes to.
data "aws_iam_policy_document" "invoke_approved_models" {
  statement {
    actions = ["bedrock:InvokeModel", "bedrock:InvokeModelWithResponseStream"]
    resources = [
      "arn:aws:bedrock:eu-central-1:111122223333:inference-profile/eu.anthropic.claude-MODEL-ID",
      "arn:aws:bedrock:eu-*::foundation-model/anthropic.claude-MODEL-ID",
    ]
  }
}
# Zero data retention is a per-Region account setting, checked in CI:
#   aws bedrock get-account-data-retention --region eu-central-1   ->  mode must be "none"
# (a model that requires retention then returns a ValidationException: decide per model)`},
      { t: "residency_check.py: refuse routes that break the customer's data policy (run; output above)", lang: "Python", src: String.raw`POLICY = {"allowed_geo": "EU", "require_zero_retention": True, "require_private_network": True}
EU = ("eu-", "europe-", "swedencentral", "francecentral", "germanywestcentral", "westeurope", "northeurope")

def check(r, p=POLICY):
    why = []
    if not r["region"].startswith(EU):
        why.append("region outside " + p["allowed_geo"])
    if r["platform"] == "bedrock" and r["model"].startswith("global."):
        why.append("global inference profile: may be processed in any commercial region")
    if r["platform"] == "foundry" and r["deployment_type"].startswith("Global"):
        why.append("Global deployment type: processed in any geography with the model")
    if p["require_zero_retention"]:
        if r["platform"] in ("bedrock", "selfhost") and r.get("retention_mode") != "none":
            why.append("retention mode is not none")
        if r["platform"] == "foundry" and r.get("abuse_monitoring_storage"):
            why.append("abuse-monitoring storage on (needs approved modified abuse monitoring)")
        if r["platform"] == "google" and not r.get("cache_disabled"):
            why.append("project caching on (up to 24 h): disable it for zero retention")
        if r["platform"] == "google" and r.get("grounding_google_search"):
            why.append("Grounding with Google Search keeps query logs")
    if p["require_private_network"] and not r.get("private_endpoint"):
        why.append("no private endpoint")
    return why

def preflight(routes):
    bad = {r["name"]: check(r) for r in routes if check(r)}
    for name, why in bad.items():
        print(f"{name:<18} FAIL  " + "; ".join(why))
    if bad:
        raise SystemExit(f"refusing to start with: {sorted(bad)}")`},
      { t: "The checks that were run: YAML parse, values schema, render, parse rendered output", lang: "Python", src: String.raw`def schema_errors(values, schema):
    v = jsonschema.Draft7Validator(schema)
    return [("/".join(map(str, e.absolute_path)) or "(top level)") + ": " + e.message
            for e in sorted(v.iter_errors(values), key=lambda e: list(map(str, e.absolute_path)))]


def main():
    R = {"parsed": {}}
    for rel in ["chart/riverside-assistant/Chart.yaml", "chart/riverside-assistant/values.yaml",
                "values-riverside.yaml", "values-typo.yaml"]:
        doc = yaml.safe_load(open(os.path.join(D, rel)))
        R["parsed"][rel] = "parsed OK, top-level keys: " + ", ".join(doc)
    schema = json.load(open(os.path.join(CH, "values.schema.json")))
    defaults = yaml.safe_load(open(os.path.join(CH, "values.yaml")))
    image_id = next(l.split()[1] for l in open(os.path.join(HERE, "results", "l8_airgap.txt")) if l.startswith("image_id"))
    riverside = merge(defaults, yaml.safe_load(open(os.path.join(D, "values-riverside.yaml"))))
    riverside["image"]["digest"] = image_id            # filled in from the air-gap bundle
    typo = merge(defaults, yaml.safe_load(open(os.path.join(D, "values-typo.yaml"))))
    R["schema"] = {"defaults": schema_errors(defaults, schema), "riverside": schema_errors(riverside, schema),
                   "typo": schema_errors(typo, schema)}
    json.dump(riverside, open(os.path.join(HERE, "results", "values-merged.json"), "w"))
    tpl = [os.path.join(CH, "templates", f) for f in ("deployment.yaml", "networkpolicy.yaml")]
    out = subprocess.run([os.path.join(D, "render", "render"), os.path.join(HERE, "results", "values-merged.json"),
                          "riverside", "riverside-ai"] + tpl, capture_output=True, text=True, check=True).stdout
    docs = [d for d in yaml.safe_load_all(out) if d]
    dep = next(d for d in docs if d["kind"] == "Deployment")
    pol = next(d for d in docs if d["kind"] == "NetworkPolicy")
    c = dep["spec"]["template"]["spec"]["containers"][0]
    R["rendered"] = out
    R["rendered_summary"] = {"documents": [d["apiVersion"] + " " + d["kind"] + " " + d["metadata"]["name"] for d in docs],
                             "image": c["image"], "env": [e["name"] for e in c["env"]],
                             "egress_rules": len(pol["spec"]["egress"]),
                             "egress_cidrs": [t["ipBlock"]["cidr"] for r in pol["spec"]["egress"] for t in r.get("to", [])]}
    R["tools"] = {t: (shutil.which(t) is not None) for t in ("helm", "terraform", "kubeconform")}
    R["kubectl_offline"] = "kubectl create --dry-run=client needs an API server for discovery; none available here"
    save("l8.json", R)
    print(json.dumps({k: v for k, v in R.items() if k != "rendered"}, indent=1))
    print(out)` }
      ],
      quiz: [
        { q: "A hospital says patient data can't leave its AWS account in the EU. What is usually the first option to propose for the LLM?", o: ["Self-host a 70B open model on GPUs in their VPC", "A frontier model through Amazon Bedrock in an EU Region, over a VPC endpoint, with an EU (not global) inference profile and retention set to none", "Our SaaS, since we have SOC 2", "Tell them LLMs can't be used"], a: 1, why: "The cloud's AI platform runs under the agreement and network controls they already have. Self-hosting is a valid fallback (air-gapped, no approved service, high steady volume) but costs GPUs and operations." },
        { q: "Your Foundry deployment is in Sweden, yet the customer's auditor says prompts may be processed outside the EU. Why might they be right?", o: ["Sweden is not in the EU", "The deployment type is Global, which may process prompts in any geography where the model runs; stored data stays in the chosen geography", "Private endpoints route through the US", "Abuse monitoring always runs in the US"], a: 1, why: "Processing location and storage location are separate settings. A Data Zone (EU) or Standard deployment keeps processing inside the boundary." },
        { q: "Why pin images by digest rather than a tag such as 0.1.0 or latest?", o: ["Digests are shorter", "A digest identifies exact content; a tag can be moved to different content, so two installs could run different code", "Helm requires digests", "Tags don't work in air-gapped networks"], a: 1, why: "Tags are mutable pointers. The schema in this lesson rejects 'latest' for that reason." },
        { q: "A bundle installs fine in your lab but hangs at startup in the air-gapped network. What do you suspect first?", o: ["The CPU is too slow", "Something downloads at runtime: model weights, a licence check, telemetry, a package install", "The YAML is invalid", "The checksum is wrong"], a: 1, why: "Invalid YAML or a bad checksum fail before startup. A hang at startup in a no-internet network is classically a download that never completes. Test by running once with networking disabled." },
        { q: "The customer's override sets 'replicas: 2' instead of 'replicaCount: 2'. Without a values schema, what happens?", o: ["Helm fails the install", "The typo is silently ignored and the default is used", "Kubernetes rejects the pod", "Two replicas are created anyway"], a: 1, why: "Unknown keys in values are ignored by templates. With additionalProperties: false in the schema, the run rejected it with \"'replicas' was unexpected\"." }
      ]
    },
    {
      t: "Security questionnaires and data handling",
      zero: `<p>In the last lesson the deployment was designed to keep Riverside's data inside their network. Their security team now wants that in writing, through a <b>security questionnaire</b>: a spreadsheet, often 100–300 questions, about how you protect their data. Until it is answered, nothing goes live. One typical question:</p>
<div class="worked"><b>Question 47:</b> Do application logs contain personal data or credentials? If so, describe controls.</div>
<p>The honest answer starts with checking. We ran our own connector with HTTP debug output switched on, the way engineers do when chasing a bug, and scanned the log. This is the real log:</p>
<pre class="snip">send: b'GET /v1/members HTTP/1.1\\r\\nHost: 127.0.0.1:18791\\r\\nAccept-Encoding: identity\\r\\nAuthorization: Bearer demo_token_7f2c91d0a8\\r\\nX-Api-Key: k_demo_123456\\r\\n\\r\\n'
reply: 'HTTP/1.1 200 OK\\r\\n'
header: Server: BaseHTTP/0.6 Python/3.12.3
header: Date: Tue, 22 Dec 2026 12:53:06 GMT
header: Content-Type: application/json
header: Content-Length: 146
INFO synced member id=42 email=priya.n@riversidefc.example tier=gold
INFO synced member id=43 email=sam.k@riversidefc.example tier=silver</pre>
<p>Scan result: 1 bearer token, 2 email addresses, 1 api key header. The debug setting printed the full <code>Authorization</code> header, a working credential, and our own log line printed members' email addresses. We switched off HTTP debug output in production builds, added a redaction filter to the logger, and scanned again:</p>
<pre class="snip">INFO synced member id=42 email=[REDACTED email address] tier=gold
INFO synced member id=43 email=[REDACTED email address] tier=silver</pre>
<p>Scan result: 0 bearer tokens, 0 email addresses, 0 api key headers. Now the answer can be specific and backed by evidence: "Logs contain member IDs but no email addresses or credentials. A redaction filter is applied to all log output, and an automated scan for tokens, API keys and email addresses runs in CI (continuous integration, the automatic checks on every code change)."</p>`,
      fig: { svg: `<svg viewBox="0 0 720 430" role="img" aria-label="Answering a security question with evidence: scan the real log, fix it, scan again"><g data-s="1"><use href="#i-doc" x="16" y="8" width="36" height="36" class="ico"/><text class="t-l" x="60" y="24">Question 47</text><text class="t-s" x="60" y="42">Do application logs contain personal data or credentials? If so, describe controls.</text></g><g data-s="2"><rect class="n" x="16" y="58" width="494" height="112" rx="10"/><text class="t-b" x="28" y="76">Our connector's log, HTTP debug output on</text><text class="t-m" x="28" y="94">send: b'GET /v1/members HTTP/1.1 …</text><text class="t-m" x="28" y="110">Authorization: Bearer demo_token_7f2c91d0a8</text><text class="t-m" x="28" y="126">X-Api-Key: k_demo_123456</text><text class="t-m" x="28" y="142">INFO synced member id=42 email=priya.n@riversidefc.example tier=gold</text><text class="t-m" x="28" y="158">INFO synced member id=43 email=sam.k@riversidefc.example tier=silver</text></g><g data-s="3"><path class="ar" d="M 510 114.0 L 522 114.0"/><rect class="n-warn" x="526" y="58" width="184" height="112" rx="10"/><text class="t-b" x="538" y="76">Scan</text><text class="t-n" x="538" y="98">1 bearer token</text><text class="t-n" x="538" y="116">2 email addresses</text><text class="t-n" x="538" y="134">1 api key header</text></g><g data-s="4"><path class="ar" d="M 263 170 L 263 184"/><rect class="n-ai" x="16" y="188" width="694" height="36" rx="10"/><text class="t-b" x="28" y="211">Fix: HTTP debug output off in production builds, and a redaction filter on the logger</text></g><g data-s="5"><path class="ar" d="M 263 224 L 263 238"/><rect class="n" x="16" y="242" width="494" height="90" rx="10"/><text class="t-b" x="28" y="260">The same log after the fix</text><text class="t-m" x="28" y="278">INFO synced member id=42 email=[REDACTED email address] tier=gold</text><text class="t-m" x="28" y="294">INFO synced member id=43 email=[REDACTED email address] tier=silver</text></g><g data-s="6"><path class="ar" d="M 510 287.0 L 522 287.0"/><rect class="n-ok" x="526" y="242" width="184" height="90" rx="10"/><text class="t-b" x="538" y="260">Scan</text><text class="t-n" x="538" y="282">0 bearer tokens</text><text class="t-n" x="538" y="300">0 email addresses</text><text class="t-n" x="538" y="318">0 api key headers</text></g><g data-s="7"><rect class="n-ok" x="16" y="346" width="694" height="76" rx="10"/><use href="#i-check" x="28" y="358" width="32" height="32" class="ico-ok"/><text class="t-b" x="72" y="368">The answer to question 47, backed by evidence</text><text class="t-s" x="72" y="388">“Logs contain member IDs but no email addresses or credentials. A redaction filter is applied</text><text class="t-s" x="72" y="404">to all log output, and an automated scan for tokens, API keys and email addresses runs in CI.”</text></g></svg>`, steps: ["Before go-live, Riverside's security team sends a questionnaire. Question 47 asks whether application logs contain personal data or credentials. The honest answer starts with checking.", "We ran our own connector with HTTP debug output switched on, as engineers do when chasing a bug. The log printed the full Authorization header and API key (demo values here), and our own log lines printed members' email addresses.", "A scan of that log found 1 bearer token, 2 email addresses and 1 API key header. A bearer token in a log is a working credential for anyone who can read the log.", "Two fixes: switch off HTTP debug output in production builds, and add a redaction filter to the logger.", "The same lines now read email=[REDACTED email address]; the request headers are no longer printed at all.", "Scanning again: 0 bearer tokens, 0 email addresses, 0 API key headers.", "Now the answer to question 47 can be specific and backed by evidence: logs hold member IDs but no emails or credentials, a redaction filter covers all output, and the scan runs in CI (the automatic checks on every code change)."], cap: "The real log scan behind one questionnaire answer: check first, fix, check again, then answer with the evidence." },
      how: `<h4>How to answer any question</h4>
<p>Three rules. <b>Accurate</b>: never guess and never promise what you do not do today; a wrong answer can become a contract term. <b>Specific</b>: names, durations, regions, versions ("TLS 1.2 or higher", "30 days", "eu-west-2"). <b>Evidenced</b>: point to something they can check: a diagram, a policy, a report, a test result like the scan above.</p>
<h4>Start from a data-flow inventory</h4>
<p>Most questions are about one of a few things: what data, where it goes, who can see it, how long it is kept. Write that down once for the engagement. For the Riverside pilot as designed in lessons 4–8 (illustrative):</p>
<div class="tbl"><table><thead><tr><th>Data</th><th>From</th><th>Stored where</th><th>Kept for</th><th>Who can access</th></tr></thead><tbody>
<tr><td>Member ID, tier</td><td>Ticketing API (lesson 4)</td><td>Database in the club's cluster</td><td>While a member; deleted by reconciliation</td><td>Assistant service account; club admins</td></tr>
<tr><td>Ticket events</td><td>Webhooks (lesson 5)</td><td>Queue, then database</td><td>90 days</td><td>Same</td></tr>
<tr><td>Staff identity</td><td>Club IdP (lessons 1–2)</td><td>User table, sessions</td><td>Until deactivated by SCIM</td><td>Club admins</td></tr>
<tr><td>Logs</td><td>All services</td><td>Club's log platform</td><td>30 days</td><td>Club ops; vendor only via support bundle</td></tr>
</tbody></table></div>
<h4>The topics that come up every time</h4>
<ul>
<li><b>Encryption</b>: in transit (TLS version, including internal hops) and at rest (which layer: disk, database, field; who holds the keys, covered in depth below).</li>
<li><b>Access control</b>: SSO and MFA for staff, least privilege, how vendor access is approved and logged.</li>
<li><b>Retention and deletion</b>: per data type, including backups, and what happens at contract end.</li>
<li><b>Sub-processors</b>: every third party that touches the data (cloud, model provider, monitoring) and where it is located.</li>
<li><b>Incident response</b>: how fast you notify them of a breach and who is the contact.</li>
</ul>
<p>For personal data handling inside AI features (redacting before prompts, PII in retrieved documents), see AI Module 8, lesson 6.</p>`,
      deep: `<h4>AI-specific questions, answered honestly</h4>
<p><b>"Is our data used to train models?"</b> The answer has two parts: what <i>you</i> do (do you fine-tune on customer data? usually no, and say so in the contract) and what your <i>model provider</i> does. For a commercial API, the answer comes from the provider's current data-use terms for your account type, which you read and cite; do not paraphrase from memory. For a self-hosted model in their network (lesson 8), nothing leaves.</p>
<p><b>"Where are prompts stored and for how long?"</b> List every place a prompt can land: your request logs, traces, an evaluation dataset, a cache, the provider's own retention. Each needs a duration. People forget traces and caches.</p>
<p><b>"Can a user's data be deleted on request?"</b> Include embeddings and caches built from it, and say how long backups take to age out.</p>
<h4>Evidence, and what each piece proves</h4>
<ul>
<li><b>SOC 2 Type II report</b>: an auditor tested your controls over a period (often 6–12 months). Type I only checks the design at one date.</li>
<li><b>ISO/IEC 27001 certificate</b>: your information security management system is certified; ask what the scope covers.</li>
<li><b>Penetration test summary</b>: an external tester attacked the product; share the summary and remediation status, not the raw report.</li>
<li><b>Data processing agreement (DPA)</b>: the legal terms for handling personal data, needed under laws such as GDPR and India's DPDP Act.</li>
</ul>
<h4>Who holds the keys: service identities and customer-managed encryption keys</h4>
<p>Two questions arrive on almost every questionnaire: "Does your service need long-lived credentials in our environment?" and "Can we hold the encryption key?"</p>
<p><b>Long-lived credentials: answer no, with a workload identity.</b> A <b>workload identity</b> is an identity the cloud gives a running service, with short-lived credentials issued and rotated automatically, so there is no key in a config file to leak (the token in the log at the top of this lesson is what a leaked static key looks like). On AWS the service runs with an IAM role (on Kubernetes: IAM Roles for Service Accounts or EKS Pod Identity). On Google Cloud it is a service account used through Workload Identity Federation for GKE. On Azure it is a managed identity (on Kubernetes: Microsoft Entra Workload ID). When our software runs in <i>our</i> account and must read something in <i>theirs</i>, they create a <b>cross-account role</b> that trusts our account and requires an <b>external ID</b>: a value unique to them. Without it, another of our customers could give us the first customer's role name and trick our service into reading the wrong account, the "confused deputy" problem. Deleting the role cuts us off instantly.</p>
<p><b>Holding the key: envelope encryption with a customer-managed key.</b> Each document is encrypted with its own random <b>data key</b>. The data key is then encrypted ("wrapped") by a <b>master key</b> that never leaves a key management service (KMS: AWS KMS, Azure Key Vault, Google Cloud KMS). We store the encrypted document next to its wrapped data key. To read, we ask the KMS to unwrap the data key. If the master key lives in the customer's own KMS account, it is a <b>customer-managed key</b> (CMK); "bring your own key" (BYOK) means they also generated it. We ran this locally with the <code>cryptography</code> library and a small stand-in for the customer's KMS that logs every request. Real output:</p>
<pre class="snip">scout-report-0412  ciphertext  244016 bytes   wrapped data key 48 bytes   under riverside-cmk/v1
medical-0412       ciphertext  164016 bytes   wrapped data key 48 bytes   under riverside-cmk/v1
read back ok: b'Hamstring strain grade 1, cleared 3 Jan. '
new master key: re-wrapped 96 bytes of data keys, re-encrypted 0 bytes of documents (0.0 ms)
stolen ciphertext + wrong key: InvalidTag
after the customer disables the key: KMS: key riverside-cmk is disabled by its owner</pre>
<p>Four things to take from it. Moving to a new master key meant re-wrapping 96 bytes, not re-encrypting 408 KB of documents. A copy of our storage without the KMS is unreadable (<code>InvalidTag</code>: the decryption check failed). Every unwrap appears in the customer's own audit log (9 entries in this run, each naming the caller: <code>rag-indexer</code>, <code>rag-api</code>, <code>key-rotation-job</code>). And when the customer disables the key, every document becomes unreadable at once, which is exactly the control they asked for.</p>
<p>In a real KMS, two details differ. The service usually generates the data key for you (AWS KMS <code>GenerateDataKey</code> returns it both in plain form and wrapped). And automatic rotation of a KMS key keeps the old key material, so existing data still decrypts without re-wrapping; you re-wrap when you move to a different key, as in the run. The trade-offs to state: revoking the key is an outage by design; every read now depends on the customer's KMS being reachable and fast, so you cache unwrapped data keys in memory for a short time; and derived data (embeddings, caches, search indexes) must be encrypted the same way, or it leaks the content the key was meant to protect.</p>
<h4>Regimes you will be asked about: HIPAA, the EU AI Act, ISO/IEC 42001 and zero data retention</h4>
<p><b>HIPAA</b> is the US law on health information. A hospital is a "covered entity". A vendor that creates, receives, stores or transmits protected health information (PHI) for it is a <b>business associate</b> and must sign a <b>business associate agreement</b> (BAA) before any PHI flows. The chain continues: your cloud and your model provider need BAAs with you. US health department guidance says a cloud provider storing encrypted PHI is still a business associate even if it holds no key. In practice the question is "which of your services are covered by a BAA?" Providers answer per feature: Anthropic's API documentation, for example, lists which API features its BAA covers and says beta features are generally not covered unless listed. Check that list for every feature in your design.</p>
<p><b>The EU AI Act</b> (Regulation (EU) 2024/1689) sorts AI uses by risk. A few practices are <b>prohibited</b> (since 2 February 2025). <b>High-risk</b> uses are listed areas such as recruitment and employment decisions, credit scoring, education and essential services; they need risk management, data governance, logging, human oversight and registration. <b>Transparency</b> duties apply to systems people interact with and to generated content: tell users they are talking to an AI, mark synthetic content. Everything else is minimal risk. Obligations for general-purpose AI model providers apply from 2 August 2025 and the transparency duties from 2 August 2026. A change adopted in mid-2026 (the "digital omnibus" on AI) moved the high-risk obligations to 2 December 2027 for the listed areas and 2 August 2028 for AI built into regulated products. The Act also separates the <b>provider</b> (who builds the system) from the <b>deployer</b> (who uses it). Expect both questions: "which tier is this?" and "which role are you?" A scouting assistant that ranks players for the club to sign may count as a recruitment use; flag it and get a legal view rather than answering yourself.</p>
<p><b>ISO/IEC 42001:2023</b> is a certifiable standard for an AI management system: policies, risk and impact assessments, and controls over how AI is built and run. It is to AI governance what ISO/IEC 27001 is to information security. A certificate answers "how do you govern AI?" the way a SOC 2 report answers "do your controls work?"; ask what its scope covers.</p>
<p><b>Zero data retention</b> (ZDR) means the model provider does not store prompts and outputs after returning the response, except where law or abuse prevention requires it. It is an arrangement approved per organisation, not a switch every account has. It covers only eligible features, and some models need retention unless you are approved. Lesson 8 shows the cloud platforms' versions of this. Answer with the provider's current documentation and the arrangement your account actually has.</p>
<h4>Traps</h4>
<p>Answering "N/A" without a reason. Copying last year's answers after the architecture changed. Saying "encrypted" without saying where. Answering for features that are on the roadmap. Letting sales answer technical questions alone.</p>`,
      prod: `<p>Keep an <b>answer library</b>: approved answers with an owner and a review date, so each new questionnaire starts 80% done and is reviewed, not rewritten. Your role as the FDE is usually the technical and AI-specific sections and the data-flow diagram; security and legal own policy and contract answers. Turn the questionnaire into engineering work where it finds real gaps, as the log scan did, and fix them before you answer.</p>
<div class="callout"><b>Tip:</b> put the log scan, the dependency scan and the values-schema check in CI and quote their results. "We test this on every change" is the strongest answer you can give.</div>
<div class="say"><b>Say it in an interview:</b> "I answer accurately, specifically and with evidence, starting from a data-flow inventory: what data, from where, stored where, for how long, who can access it. For AI questions I separate what we do from what the model provider does and cite their current terms. When a question exposes a gap, I fix it first: on one project a log scan showed debug logging leaking a bearer token and emails, so we added redaction and a CI check before answering."</div>
<p><b>Next:</b> even well-secured systems fail in production, and rarely one thing at a time.</p>`,
      code: [
        { t: "The log scanner and redaction filter used in the run", lang: "Python", src: String.raw`PATTERNS = {
    "bearer token": re.compile(r"Bearer\s+[A-Za-z0-9._\-]{8,}"),
    "email address": re.compile(r"[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}"),
    "api key header": re.compile(r"(?i)x-api-key:\s*\S+"),
}


def scan(text):
    return {name: len(p.findall(text)) for name, p in PATTERNS.items()}


class Redact(logging.Filter):
    """Applied to every log record before it is written."""
    def filter(self, record):
        msg = record.getMessage()
        for name, p in PATTERNS.items():
            msg = p.sub("[REDACTED " + name + "]", msg)
        record.msg, record.args = msg, None
        return True` },
        { t: "Envelope encryption with a customer-managed key, and what revoking it does (run locally)", lang: "Python", src: String.raw`# envelope.py: envelope encryption with a customer-managed key (BYOK / CMK), run locally.
# FakeKMS stands in for the customer's AWS KMS / Azure Key Vault / Cloud KMS: the master key never
# leaves it; we only ever ask it to wrap or unwrap small data keys, and it logs every request.
import json, os, time
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.exceptions import InvalidTag

class FakeKMS:
    def __init__(self):
        self.keys = {"riverside-cmk/v1": AESGCM.generate_key(256)}   # lives in the customer's HSM
        self.enabled, self.audit = True, []
    def _use(self, key_id, op, caller):
        self.audit.append({"op": op, "key": key_id, "caller": caller, "allowed": self.enabled})
        if not self.enabled:
            raise PermissionError("KMS: key riverside-cmk is disabled by its owner")
        return AESGCM(self.keys[key_id])
    def wrap(self, key_id, data_key, caller):
        nonce = os.urandom(12)
        return {"key_id": key_id, "nonce": nonce.hex(),
                "wrapped": self._use(key_id, "Encrypt", caller).encrypt(nonce, data_key, key_id.encode()).hex()}
    def unwrap(self, w, caller):
        return self._use(w["key_id"], "Decrypt", caller).decrypt(bytes.fromhex(w["nonce"]), bytes.fromhex(w["wrapped"]), w["key_id"].encode())
    def rotate(self):
        self.keys["riverside-cmk/v2"] = AESGCM.generate_key(256)
        return "riverside-cmk/v2"

def encrypt_doc(kms, key_id, plaintext: bytes, doc_id: str):
    data_key = AESGCM.generate_key(256)                 # a fresh key per document, used locally
    nonce = os.urandom(12)
    ct = AESGCM(data_key).encrypt(nonce, plaintext, doc_id.encode())
    return {"doc_id": doc_id, "nonce": nonce.hex(), "ciphertext": ct, "data_key": kms.wrap(key_id, data_key, "rag-indexer")}

def decrypt_doc(kms, blob, caller="rag-api"):
    data_key = kms.unwrap(blob["data_key"], caller)
    return AESGCM(data_key).decrypt(bytes.fromhex(blob["nonce"]), blob["ciphertext"], blob["doc_id"].encode())

kms = FakeKMS()
docs = {"scout-report-0412": b"Left back, 19, strong in 1v1 defending; wants a 3-year deal. " * 4000,
        "medical-0412": b"Hamstring strain grade 1, cleared 3 Jan. " * 4000}
store = {d: encrypt_doc(kms, "riverside-cmk/v1", p, d) for d, p in docs.items()}
for d, b in store.items():
    print("%-18s ciphertext %7d bytes   wrapped data key %d bytes   under %s" % (
        d, len(b["ciphertext"]), len(bytes.fromhex(b["data_key"]["wrapped"])), b["data_key"]["key_id"]))
print("read back ok:", decrypt_doc(kms, store["medical-0412"])[:41])

# moving to a new master key: re-wrap the small data keys under v2; the large ciphertexts are not touched
v2 = kms.rotate()
t = time.perf_counter(); rewrapped = 0
for b in store.values():
    dk = kms.unwrap(b["data_key"], "key-rotation-job")
    b["data_key"] = kms.wrap(v2, dk, "key-rotation-job"); rewrapped += len(bytes.fromhex(b["data_key"]["wrapped"]))
print("new master key: re-wrapped %d bytes of data keys, re-encrypted 0 bytes of documents (%.1f ms)" % (rewrapped, 1000 * (time.perf_counter() - t)))
print("after re-wrap, read ok:", decrypt_doc(kms, store["scout-report-0412"])[:30])

# a leaked copy of our storage is useless without the KMS
try:
    AESGCM(os.urandom(32)).decrypt(bytes.fromhex(store["medical-0412"]["nonce"]), store["medical-0412"]["ciphertext"], b"medical-0412")
except InvalidTag:
    print("stolen ciphertext + wrong key: InvalidTag")

# the customer revokes access: every document becomes unreadable at once
kms.enabled = False
try:
    decrypt_doc(kms, store["medical-0412"])
except PermissionError as e:
    print("after the customer disables the key:", e)
print("\nKMS audit log (the customer's copy):")
for a in kms.audit:
    print("  ", json.dumps(a))` }
      ],
      quiz: [
        { q: "A questionnaire asks 'Is our data used to train models?' and you use a commercial LLM API. What is a good answer?", o: ["'No' without checking", "Separate what you do (no fine-tuning on their data, in the contract) from what the provider does, and cite the provider's current data-use terms for your account", "'Yes, to improve the product'", "'N/A'"], a: 1, why: "Both halves matter, and the provider half must come from their current terms, not memory." },
        { q: "Why was the bearer token in the log a serious finding?", o: ["Tokens are long", "A logged token is a working credential for its lifetime; anyone who can read logs can call the API as that client", "It makes logs slower", "It breaks JSON parsing"], a: 1, why: "Log platforms usually have much wider access than secret stores. The fix was removing debug output and adding redaction, then proving it with a scan." },
        { q: "What does a SOC 2 Type II report show that Type I does not?", o: ["Nothing", "That controls operated effectively over a period, not only that they were designed correctly at one date", "That the product has no bugs", "Encryption key lengths"], a: 1, why: "Type I is a point-in-time design review; Type II tests operation over months." },
{ q: "The customer asks to hold the encryption key for everything you store. With envelope encryption, what happens when they disable their master key?", o: ["Nothing until you restart", "Every data key can no longer be unwrapped, so every document becomes unreadable at once", "Only new documents are affected", "You can still decrypt with a cached copy of the master key"], a: 1, why: "Each document's data key is wrapped by their master key, which never leaves their KMS. In the run, disabling it made the next read fail with 'disabled by its owner'. That is the control they want, and an outage by design." },
        { q: "Your SaaS reads files from customers' AWS accounts through a cross-account role. Why does each role require a unique external ID?", o: ["It encrypts the files", "It stops one customer from giving you another customer's role and tricking your service into reading the wrong account", "AWS charges less", "It replaces the IAM policy"], a: 1, why: "This is the confused deputy problem. The external ID is a per-customer value your service sends when assuming the role, so a role name alone is not enough." },
        { q: "A US hospital wants your RAG assistant. Before any patient data flows, what must be in place?", o: ["A SOC 2 Type I report", "A business associate agreement with the hospital, and BAAs covering each service in your chain that touches PHI, for the features you use", "Encryption alone", "Nothing if the data is encrypted"], a: 1, why: "Under HIPAA a vendor handling PHI is a business associate. Encryption does not remove the need for a BAA, and providers cover only listed features." }
      ]
    },
    {
      t: "Prioritising multiple production issues and incident communication",
      zero: `<p>The last lesson was about preventing problems. This one is about the evening three of them land at once. The three issues below are the bugs reproduced in lessons 1, 6 and 7, placed on one match-day evening at three customers (the timeline and customers are illustrative; the technical facts come from those runs).</p>
<div class="worked"><b>19:10, match day.</b><br>
<b>A. Riverside FC</b>: "Nobody can log in to the scouting assistant." Every login fails with <code>InvalidSignatureError</code>: their IdP rotated its signing key and our service still has only the old one (lesson 1).<br>
<b>B. Hillford Town</b> (a second club): their membership export from our system is missing new members: 14 of 63 in a 20-second test window, the same-second bug from lesson 7. Nobody at Hillford has noticed yet.<br>
<b>C. A Riverside executive</b> messages your CEO: "The stats panel is painfully slow." Each page takes 2.4 s (lesson 6).</div>
<p>You are the on-call FDE. The triage we would do:</p>
<div class="tbl"><table><thead><tr><th>Issue</th><th>Who is affected</th><th>Harm if it waits an hour</th><th>Workaround?</th><th>Severity</th><th>Order</th></tr></thead><tbody>
<tr><td>A. Login down</td><td>All Riverside users</td><td>Service unusable on match day</td><td>No</td><td>SEV1</td><td>1: mitigate now</td></tr>
<tr><td>B. Missing members</td><td>Hillford; wrong data spreading into exports</td><td>More wrong records sent onward; invisible until someone acts on it</td><td>Pause exports</td><td>SEV2</td><td>2: contain in parallel</td></tr>
<tr><td>C. Slow panel</td><td>One executive, one feature</td><td>Annoyance</td><td>Yes, other panels work</td><td>SEV3</td><td>3: acknowledge, schedule</td></tr>
</tbody></table></div>
<p><b>Severity</b> is a label for impact that everyone agrees on in advance, so nobody argues about it during an incident. The loudest issue (C, through the CEO) is the least severe.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 440" role="img" aria-label="Three production issues at one match-day evening: severity, order of action and the first incident update"><text class="t-b" x="16" y="22">19:10, match day: three issues at once</text><g data-s="1"><rect class="n" x="16" y="36" width="220" height="98" rx="10"/><text class="t-s" x="28" y="56">A · Riverside FC</text><text class="t-l" x="28" y="80">Login down</text><text class="t-s" x="28" y="102">every login: InvalidSignatureError</text><text class="t-s" x="28" y="120">IdP rotated its signing key</text><rect class="n" x="250" y="36" width="220" height="98" rx="10"/><text class="t-s" x="262" y="56">B · Hillford Town</text><text class="t-l" x="262" y="80">Missing members</text><text class="t-s" x="262" y="102">14 of 63 in a 20 s test window</text><text class="t-s" x="262" y="120">nobody has noticed yet</text><rect class="n" x="484" y="36" width="220" height="98" rx="10"/><text class="t-s" x="496" y="56">C · an executive, via your CEO</text><text class="t-l" x="496" y="80">Slow stats panel</text><text class="t-s" x="496" y="102">2.4 s per page</text><text class="t-s" x="496" y="120">the loudest message</text></g><g data-s="2"><path class="ln" d="M 126.0 134 L 126.0 146"/><rect class="n-warn" x="16" y="150" width="220" height="46" rx="10"/><text class="t-b" x="28" y="170">SEV1: all users, no workaround</text><text class="t-s" x="28" y="188">1: mitigate now</text><path class="ln" d="M 360.0 134 L 360.0 146"/><rect class="n-fde" x="250" y="150" width="220" height="46" rx="10"/><text class="t-b" x="262" y="170">SEV2: wrong data spreading</text><text class="t-s" x="262" y="188">2: contain in parallel</text><path class="ln" d="M 594.0 134 L 594.0 146"/><rect class="n" x="484" y="150" width="220" height="46" rx="10"/><text class="t-b" x="496" y="170">SEV3: one feature, workaround</text><text class="t-s" x="496" y="188">3: acknowledge, schedule</text></g><g data-s="3"><rect class="n-ai" x="16" y="208" width="688" height="34" rx="10"/><text class="t-s" x="28" y="230">Get help: page a second engineer and name an incident commander, who decides and does not debug</text></g><g data-s="4"><path class="ar" d="M 126.0 254 L 126.0 262"/><rect class="n-ok" x="16" y="266" width="220" height="50" rx="10"/><text class="t-b" x="28" y="287">Load the new key (JWKS)</text><text class="t-s" x="28" y="305">verify one login works</text></g><g data-s="5"><path class="ar" d="M 360.0 254 L 360.0 262"/><rect class="n-ok" x="250" y="266" width="220" height="50" rx="10"/><text class="t-b" x="262" y="287">Pause Hillford's exports</text><text class="t-s" x="262" y="305">tell Hillford; root fix by daylight</text></g><g data-s="6"><path class="ar" d="M 594.0 254 L 594.0 262"/><rect class="n" x="484" y="266" width="220" height="50" rx="10"/><text class="t-b" x="496" y="287">Reply to the executive</text><text class="t-s" x="496" y="305">say when they will hear next; ticket</text></g><g data-s="7"><rect class="n" x="16" y="334" width="688" height="98" rx="10"/><use href="#i-doc" x="26" y="346" width="32" height="32" class="ico"/><text class="t-m" x="68" y="356">[SEV1] Scouting assistant login unavailable — Riverside FC — 19:25</text><text class="t-s" x="68" y="376">Impact: since about 19:05, all Riverside users get an error when logging in.</text><text class="t-s" x="68" y="392">Cause: the club's identity provider signs with a new key we do not yet trust.</text><text class="t-s" x="68" y="408">Action: we are loading the new key now. No action needed from you.</text><text class="t-s" x="68" y="424">Next update: 19:45 or sooner if resolved.</text><text class="t-n" x="692" y="424" text-anchor="end">within 15 min</text></g></svg>`, steps: ["19:10 on a match day, three issues land at once (an illustrative evening built from the bugs in lessons 1, 6 and 7). A: nobody at Riverside can log in. B: Hillford's export is missing 14 of 63 new members. C: an executive tells your CEO the stats panel is slow, 2.4 s per page.", "Severity is impact agreed in advance. A is SEV1: all users, no workaround. B is SEV2: quiet, but wrong data spreads every hour. C is SEV3: one feature, other panels work. The loudest issue is the least severe.", "You cannot debug A, contain B and write updates alone. Page a second engineer and name an incident commander, who decides, assigns and keeps the timeline but does not debug.", "Mitigate before you fix. For A, load the IdP's new signing key from its JWKS endpoint, then verify that one login works. Minutes, not hours.", "Contain B in parallel: pause Hillford's exports so no more wrong data leaves, and tell Hillford what you paused. The root-cause fix (the overlap cursor) can wait for daylight.", "Acknowledge C: reply to the executive with what you know and when they will hear next, and ticket it.", "Within 15 minutes, the first update for A: what users see since about 19:05, the cause as currently understood, what you are doing, and the next update at 19:45. Then update on schedule even if nothing changed."], cap: "One illustrative match-day evening: three issues ordered by impact, not volume, each with its first action, and the first SEV1 update." },
      how: `<h4>How to order issues</h4>
<p>Score each issue on four questions, in this order of weight:</p>
<ol>
<li><b>Safety, security or data integrity?</b> Leaked data or wrong data that spreads gets attention even if few people see it. Issue B is quiet but each hour adds wrong records.</li>
<li><b>How many users, how badly?</b> "All users cannot log in" beats "one panel is slow".</li>
<li><b>Is there a workaround?</b> A workaround lowers urgency.</li>
<li><b>Is it getting worse?</b> A growing queue or spreading data raises urgency.</li>
</ol>
<p>Then act on the order, but not strictly one at a time. <b>Mitigate before you fix</b>: for A, the mitigation is to load the IdP's new key from its JWKS endpoint (a restart of the token validator, or the "refetch on unknown kid" logic from lesson 1). For B, containment is pausing exports so no more wrong data leaves while you work. Both take minutes. The root-cause fix for B (the overlap cursor) can wait for daylight.</p>
<h4>Roles</h4>
<p>On a SEV1, one person is the <b>incident commander</b>: they decide, assign and keep the timeline; they do not debug. Someone else does <b>communication</b>. Others work the problem. If you are alone, say so early and ask for a second person: you cannot debug A, contain B and write updates at the same time.</p>
<h4>The first update (A), within 15 minutes</h4>
<div class="worked"><b>[SEV1] Scouting assistant login unavailable — Riverside FC — 19:25</b><br>
<b>Impact:</b> Since about 19:05, all Riverside users get an error when logging in. Users already logged in are not affected.<br>
<b>Cause (current understanding):</b> The club's identity provider started signing with a new key that our service does not yet trust.<br>
<b>Action:</b> We are loading the new key now. No action needed from you.<br>
<b>Next update:</b> 19:45 or sooner if resolved.</div>
<p>It says what users see, not internal jargon; what you know and don't; what you are doing; and when the next update comes. Send updates at that time even if nothing changed.</p>`,
      deep: `<h4>Hard calls</h4>
<p><b>Pressure from above vs severity.</b> Issue C arrives through your CEO. Reply within minutes, kindly, with a plan: "We've reproduced it: each page takes about 2.4 seconds because of a slow query on the stats side. We have an outage at another customer right now; we'll have a fix plan for the panel tomorrow by 11:00." Acknowledging fast is what the executive needs; reordering the queue is not.</p>
<p><b>Silent data issues vs loud outages.</b> B is easy to put last because nobody is shouting. But wrong data copied into exports, reports or an AI assistant's answers is harder to undo than downtime. Contain it early (pause the export), tell the customer proactively, and plan the backfill.</p>
<p><b>Tell a customer who hasn't noticed?</b> Yes. Finding out later that you knew destroys trust faster than the bug.</p>
<p><b>When to wake people.</b> Decide in the runbook, not at 19:10: for example, SEV1 pages the service owner immediately; SEV2 pages if no containment within 30 minutes.</p>
<h4>Severity levels (a common pattern; agree your own with the customer)</h4>
<div class="tbl"><table><thead><tr><th>Level</th><th>Meaning</th><th>Response</th><th>Updates</th></tr></thead><tbody>
<tr><td>SEV1</td><td>Service down or data exposed, for a whole customer</td><td>Immediately, all hands needed</td><td>Every 15–30 min</td></tr>
<tr><td>SEV2</td><td>Major feature broken or data wrong, workaround possible</td><td>Same day</td><td>Every 1–2 hours</td></tr>
<tr><td>SEV3</td><td>Degraded or cosmetic, few users</td><td>Planned</td><td>When it changes</td></tr>
</tbody></table></div>
<h4>Many customers on one service: per-tenant SLOs</h4>
<p>Riverside and Hillford are <b>tenants</b>: customers sharing one deployment of our service. A <b>service level objective</b> (SLO) is a target such as "99.5% of requests succeed and 95% of them finish within 800 ms". <b>p95</b> is the latency that 95% of requests beat. Each customer's contract can set its own target, and a dashboard that averages all tenants hides the small ones.</p>
<p>We generated one hour of request log for four tenants and checked each against its own target (plain Python with a fixed random seed; Ashby and Kestrel are further illustrative clubs). Real output:</p>
<pre class="snip">tenant     requests errors error % p95 ms  target            status
riverside     21600     41   0.19%    532  0.5% / 800 ms     OK
ashby         10800     23   0.21%    530  0.5% / 800 ms     OK
kestrel        7200     16   0.22%    533  1.0% / 1200 ms    OK
hillford       1440     62   4.31%   1067  0.1% / 600 ms     BREACH
ALL           41040    142   0.35%    559  0.5% / 800 ms     OK</pre>
<p>The global line says everything is fine: 0.35% errors, p95 559 ms. Hillford sends 3.5% of the traffic, and for them 4.31% of requests fail and p95 is 1,067 ms against a strict 0.1% / 600 ms contract. Their 62 errors are 44% of all errors, yet too few to move the average. That is how one customer's SEV2 stays invisible until they phone you.</p>
<pre class="snip">for t, cfg in TENANTS.items():                       # per-tenant config: targets come from the contract
    mine = [(s, ms) for tt, s, ms in log if tt == t]
    er = sum(1 for s, _ in mine if s >= 500) / len(mine)
    q = statistics.quantiles([ms for _, ms in mine], n=20)[-1]    # p95
    ok = (1 - er) >= cfg["slo_success"] and q <= cfg["slo_p95_ms"]</pre>
<p>Three rules follow.</p>
<ol><li><b>Tag everything with the tenant</b> (requests, log lines, traces, metrics) and alert per tenant against that tenant's own target. Keep the targets in per-tenant configuration, next to its feature flags, rate limits and IdP settings, not in code.</li>
<li><b>Isolate where one tenant can hurt another.</b> A <b>noisy neighbour</b> is a tenant whose load slows everyone else: give each tenant its own rate limit and queue share. Scope every query by tenant (lesson 3's tenant-scoped 404). Customers who require it get separate encryption keys or their own deployment (lesson 8).</li>
<li><b>Be careful with small tenants.</b> At 1,440 requests an hour, a single bad minute moves their error rate a lot, so use longer windows or a minimum number of requests before paging.</li></ol>
<p>Severity follows the customer's contract, not the global graph: the Hillford breach above is Hillford's incident even though the overall dashboard is green.</p>
<h4>After the incident</h4>
<p>Write a <b>blameless postmortem</b> for A and B: timeline, impact, root cause, what went well, and action items with owners. "Blameless" means it asks why the system allowed the mistake, not who made it. For A the action item is obvious from lesson 1: refetch the JWKS on an unknown <code>kid</code> instead of caching one key forever.</p>`,
      flow: { title: "Three issues at once: the first 30 minutes", steps: [
        { t: "Stop and list", d: "Write all three issues in one place with who reported them and when. Five minutes of triage saves an hour of thrashing." },
        { t: "Assign severity", d: "Impact first, volume second. A = SEV1 (all users, no workaround), B = SEV2 (wrong data spreading), C = SEV3 (one panel slow)." },
        { t: "Get help", d: "Page a second engineer or the service owner for the SEV1. Name an incident commander." },
        { t: "Mitigate A", d: "Load the IdP's new signing key from the JWKS endpoint. Verify one login works." },
        { t: "Contain B", d: "Pause Hillford's exports so no more wrong data leaves. Tell Hillford what happened and what you paused." },
        { t: "Acknowledge C", d: "Reply to the executive with what you know and when they'll hear next. Ticket it." },
        { t: "Communicate on schedule", d: "Updates to Riverside every 20 minutes until resolved, then a resolution note and a postmortem date." }
      ] },
      prod: `<ul>
<li><b>Agree severity definitions and contacts with each customer at kickoff</b>, not during the first incident.</li>
<li><b>Keep status update templates</b> ready (the one above), and one place where customers see status.</li>
<li><b>Alert per customer, not only globally</b>: each tenant against its own contract target (the per-tenant SLO section above).</li>
<li><b>Track time to acknowledge, time to mitigate and time to resolve</b> per incident; they show whether your process works.</li>
<li><b>Look for the shared cause.</b> Three issues at once are sometimes one: a certificate expiry, a deploy, a network change. Check what changed at 19:00 before treating them separately.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I list everything first, then rank by harm: security and data integrity, then number of users and severity of impact, then whether there's a workaround and whether it's getting worse. I mitigate the outage, contain the silent data problem in parallel so it stops spreading, and acknowledge the loud but minor complaint with a plan. I get a second person for the SEV1, send updates on a fixed schedule, tell customers about issues they haven't noticed, and write a blameless postmortem."</div>
<p><b>Next:</b> most of the fixes above need the customer's own engineers. Working well with them is a skill of its own.</p>`,
      quiz: [
        { q: "Which issue should usually get attention first: a slow panel reported by an executive, or wrong data silently spreading into another customer's exports?", o: ["The executive's, because of who reported it", "The wrong data: contain it so it stops spreading, and reply to the executive with a plan", "Neither until the morning", "Whichever came first"], a: 1, why: "Data integrity problems get harder to undo every hour. The executive needs a fast, honest acknowledgement, not a reordered queue." },
        { q: "What is the incident commander's job during a SEV1?", o: ["Fix the bug personally", "Decide, assign work, keep the timeline and make sure updates go out; not debug", "Write the postmortem only", "Talk to the press"], a: 1, why: "Someone has to coordinate. An IC who is deep in a debugger stops coordinating." },
        { q: "Hillford hasn't noticed the missing members. Should you tell them?", o: ["No, fix it quietly", "Yes, proactively, with what happened, what you paused and the plan", "Only if they ask", "Only after the fix ships"], a: 1, why: "They will find out eventually. Hearing it from you first, with a plan, keeps trust; discovering you knew destroys it." },
        { q: "Global error rate is 0.35%, under the 0.5% target. Why might a customer still be in breach?", o: ["They can't; the global rate includes them", "A small tenant's errors barely move the average: in the run Hillford had 4.31% errors on 3.5% of the traffic while the global line was OK", "Global rates are always wrong", "Only latency can breach, not errors"], a: 1, why: "Averages weight tenants by traffic. Measure each tenant against its own contract target." }
      ]
    },
    {
      t: "Working with customer engineering teams",
      zero: `<p>Every fix in the last lesson needed someone at the customer: the IdP admin, the ticketing team, the network team. Most integration delays are not technical; they are a week waiting for an answer to an unclear email. One habit fixes much of it: agree on a <b>contract</b>, written down and tested.</p>
<p>We wrote down what our connector needs from a member record as a JSON Schema (a standard way to describe the shape of JSON data). Riverside's CRM team sent five sample records from their real export. We ran the samples against the schema:</p>
<div class="tbl"><table><thead><tr><th>Sample record (from the CRM team)</th><th>Result</th><th>Schema errors</th></tr></thead><tbody><tr><td><code>{"id": 42, "email": "priya.n@riversidefc.example", "tier": "gold", "updated_at": "2026-12-01T18:04:11Z"}</code></td><td><b>pass</b></td><td>-</td></tr><tr><td><code>{"id": "43", "email": "sam.k@riversidefc.example", "tier": "silver", "updated_at": "2026-12-01T18:05:02Z"}</code></td><td><b>fail</b></td><td>id: '43' is not of type 'integer'</td></tr><tr><td><code>{"id": 44, "email": "j.osei@riversidefc.example", "tier": "Gold", "updated_at": "2026-12-01T18:06:40Z"}</code></td><td><b>fail</b></td><td>tier: 'Gold' is not one of ['bronze', 'silver', 'gold']</td></tr><tr><td><code>{"id": 45, "email": null, "tier": "bronze", "updated_at": "01/12/2026 18:07"}</code></td><td><b>fail</b></td><td>email: None is not of type 'string'<br>updated_at: '01/12/2026 18:07' is not ISO 8601 with a timezone</td></tr><tr><td><code>{"id": 46, "email": "l.rao@riversidefc.example", "tier": "bronze", "updated_at": "2026-12-01T23:37:59+05:30"}</code></td><td><b>pass</b></td><td>-</td></tr></tbody></table></div>
<p>Three of five failed, for three different reasons. Each one would have become a bug like lesson 7's: intermittent, data-dependent, discovered weeks later. Instead it became one table in one meeting, with a decision per row:</p>
<div class="tbl"><table><thead><tr><th>Finding</th><th>Decision</th><th>Owner</th></tr></thead><tbody>
<tr><td>ID sent as a string</td><td>We accept both and convert; they fix it in their next release</td><td>Us, then them</td></tr>
<tr><td><code>Gold</code> vs <code>gold</code></td><td>We normalise case on our side</td><td>Us</td></tr>
<tr><td>Null email, local date format</td><td>Their export sends ISO 8601 with timezone; null emails are allowed and flagged</td><td>Them; schema updated</td></tr>
</tbody></table></div>
<p>(The samples and decisions are illustrative; the validation results are from the run.)</p>`,
      fig: { svg: `<svg viewBox="0 0 720 428" role="img" aria-label="A written contract tested against five real sample records: two pass, three fail for three different reasons, and one decision per finding"><g data-s="1"><use href="#i-person" x="16" y="12" width="40" height="40" class="ico"/><text class="t-l" x="64" y="30">Riverside CRM team</text><text class="t-s" x="64" y="48">sends 5 sample records</text><path class="ar" d="M 230 40 L 252 40"/><rect class="n" x="256" y="8" width="250" height="100" rx="10"/><text class="t-b" x="268" y="28">Our contract (JSON Schema)</text><text class="t-m" x="268" y="48">id: integer</text><text class="t-m" x="268" y="64">email: string</text><text class="t-m" x="268" y="80">tier: bronze | silver | gold</text><text class="t-m" x="268" y="96">updated_at: ISO 8601 + timezone</text><rect class="n" x="16" y="120" width="688" height="30" rx="6"/><text class="t-m" x="28" y="139">{&quot;id&quot;: 42, &quot;tier&quot;: &quot;gold&quot;, …}</text><rect class="n" x="16" y="156" width="688" height="30" rx="6"/><text class="t-m" x="28" y="175">{&quot;id&quot;: &quot;43&quot;, &quot;tier&quot;: &quot;silver&quot;, …}</text><rect class="n" x="16" y="192" width="688" height="30" rx="6"/><text class="t-m" x="28" y="211">{&quot;id&quot;: 44, &quot;tier&quot;: &quot;Gold&quot;, …}</text><rect class="n" x="16" y="228" width="688" height="44" rx="6"/><text class="t-m" x="28" y="247">{&quot;id&quot;: 45, &quot;email&quot;: null, …}</text><rect class="n" x="16" y="278" width="688" height="30" rx="6"/><text class="t-m" x="28" y="297">{&quot;id&quot;: 46, &quot;updated_at&quot;: &quot;…T23:37:59+05:30&quot;}</text></g><g data-s="2"><rect class="n-ok" x="16" y="120" width="688" height="30" rx="6"/><text class="t-m" x="28" y="139">{&quot;id&quot;: 42, &quot;tier&quot;: &quot;gold&quot;, …}</text><use href="#i-check" x="332" y="125" width="20" height="20" class="ico-ok"/><text class="t-s" x="362" y="139">pass</text><rect class="n-ok" x="16" y="278" width="688" height="30" rx="6"/><text class="t-m" x="28" y="297">{&quot;id&quot;: 46, &quot;updated_at&quot;: &quot;…T23:37:59+05:30&quot;}</text><use href="#i-check" x="332" y="283" width="20" height="20" class="ico-ok"/><text class="t-s" x="362" y="297">pass</text></g><g data-s="3"><rect class="n-warn" x="16" y="156" width="688" height="30" rx="6"/><text class="t-m" x="28" y="175">{&quot;id&quot;: &quot;43&quot;, &quot;tier&quot;: &quot;silver&quot;, …}</text><use href="#i-cross" x="332" y="161" width="20" height="20" class="ico-warn"/><text class="t-s" x="362" y="175">id: '43' is not of type 'integer'</text><rect class="n-warn" x="16" y="192" width="688" height="30" rx="6"/><text class="t-m" x="28" y="211">{&quot;id&quot;: 44, &quot;tier&quot;: &quot;Gold&quot;, …}</text><use href="#i-cross" x="332" y="197" width="20" height="20" class="ico-warn"/><text class="t-s" x="362" y="211">tier: 'Gold' is not one of ['bronze', 'silver', 'gold']</text></g><g data-s="4"><rect class="n-warn" x="16" y="228" width="688" height="44" rx="6"/><text class="t-m" x="28" y="247">{&quot;id&quot;: 45, &quot;email&quot;: null, …}</text><use href="#i-cross" x="332" y="233" width="20" height="20" class="ico-warn"/><text class="t-s" x="362" y="247">email: None is not of type 'string'</text><text class="t-s" x="362" y="263">updated_at: '01/12/2026 18:07' is not ISO 8601 with a timezone</text><path class="ar" d="M 506 58 L 526 58"/><rect class="n-warn" x="530" y="26" width="174" height="64" rx="10"/><text class="t-l" x="617" y="54" text-anchor="middle">3 of 5 failed</text><text class="t-s" x="617" y="74" text-anchor="middle">three different reasons</text></g><g data-s="5"><text class="t-b" x="16" y="328">One meeting, one decision per finding</text><rect class="n-ai" x="16" y="336" width="220" height="84" rx="10"/><text class="t-b" x="28" y="356">ID sent as a string</text><text class="t-s" x="28" y="374">we accept both and convert;</text><text class="t-s" x="28" y="390">they fix it in their next release</text><text class="t-n" x="28" y="410">owner: us, then them</text><rect class="n-ai" x="250" y="336" width="220" height="84" rx="10"/><text class="t-b" x="262" y="356">Gold vs gold</text><text class="t-s" x="262" y="374">we normalise case</text><text class="t-s" x="262" y="390">on our side</text><text class="t-n" x="262" y="410">owner: us</text><rect class="n-ai" x="484" y="336" width="220" height="84" rx="10"/><text class="t-b" x="496" y="356">Null email, local date</text><text class="t-s" x="496" y="374">their export sends ISO 8601 + zone;</text><text class="t-s" x="496" y="390">null emails allowed and flagged</text><text class="t-n" x="496" y="410">owner: them; schema updated</text></g></svg>`, steps: ["Write down what the connector needs as a contract: a JSON Schema for one member record. Riverside's CRM team sends five sample records from their real export (the samples are illustrative).", "We ran the samples against the schema. Records 42 and 46 pass. 46 uses a +05:30 timezone, which is fine: the contract asks for ISO 8601 with a timezone, not for UTC.", "Record 43 fails because its id is the string '43', not an integer. Record 44 fails because its tier is 'Gold', and the schema allows only bronze, silver or gold.", "Record 45 fails twice: email is null, and updated_at is '01/12/2026 18:07', a local format with no timezone. Three of five failed, for three different reasons; each would have become a quiet, data-dependent bug like lesson 7's.", "Instead it became one table in one meeting, with a decision and an owner per finding: we accept string IDs and they fix their export; we normalise case; they send ISO 8601 dates, and null emails are allowed and flagged."], cap: "The contract test from the run: five sample records against one JSON Schema, then one written decision and owner for each failure." },
      how: `<h4>An integration kickoff that works</h4>
<ol>
<li><b>One shared channel</b> and one named owner on each side for each system (IdP, ticketing, network, security).</li>
<li><b>The contract</b>: endpoints, auth method, rate limits, status codes (lesson 3), schemas with examples, how deletes are signalled (lesson 4), webhook signing (lesson 5).</li>
<li><b>Samples early</b>: ask for real (or realistic, anonymised) records in week one and run them through the contract test, as above.</li>
<li><b>A sandbox</b> with realistic volume, or a written promise of one.</li>
<li><b>A written list of asks</b> with dates: "IdP app registration by Thursday", "CA bundle by Friday" (lesson 6).</li>
</ol>
<p>Who does what is easier to agree when it is a table. A RACI chart lists each task against who is <b>R</b>esponsible (does it), <b>A</b>ccountable (signs off), <b>C</b>onsulted and <b>I</b>nformed. Keep it to the ten tasks that actually block you.</p>
<h4>Make their work small</h4>
<p>Every ask costs them time they did not plan for. Write the exact change: "Please add <code>https://scout.vendor.example/callback</code> as a redirect URI on app X" beats "please configure SSO". Send the curl command that reproduces a problem. Offer to pair on a call. The smaller and clearer the ask, the faster it is done.</p>`,
      deep: `<h4>Why customer engineers resist, and what helps</h4>
<p>Resistance is usually reasonable from where they sit:</p>
<ul>
<li><b>"We'll be on call for your thing."</b> Show how it fails safely: rate limits respected (lesson 4), no retry storms, a kill switch, and who gets paged. Offer to carry the pager for the pilot.</li>
<li><b>"This is a security risk."</b> Bring the data-flow inventory and the security answers (lesson 9) to them before they ask.</li>
<li><b>"We have our own roadmap."</b> Tie your ask to a goal their manager already has, using what you learned in Stage 1's stakeholder map. Ask for the smallest version.</li>
<li><b>"Last vendor broke production."</b> Start read-only, in their sandbox, with a rollback plan written down.</li>
</ul>
<h4>Earning trust in the first weeks</h4>
<p>Do what you said, when you said, especially small things. Share credit: a thank-you to their manager naming the engineer who helped. Fix problems in your own code quickly and say so plainly. Never surprise them in front of their bosses; tell them first.</p>
<h4>When it stalls</h4>
<p>If an ask is stuck past its date, first check you made it easy (is the exact change written down?). Then ask their owner what is blocking them. Only then escalate, through your sponsor to theirs, framed as a shared risk to the go-live date, never as blame. Across time zones (an India-based FDE with a UK club, for example), agree a daily overlap hour and write decisions down so nobody waits a night for an answer.</p>`,
      prod: `<ul>
<li><b>Keep the contract test in CI</b> and re-run it on every new sample or schema change; when their export changes, you find out from a failing test, not a customer.</li>
<li><b>Keep a decision log</b>: date, decision, who agreed. It ends "but we never agreed to that" conversations.</li>
<li><b>Send a weekly written status</b>: done, next, blocked (with owner and date).</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I make the integration a written, tested contract: schemas with real samples run through a contract test in week one. In one case three of five sample records failed for three different reasons, and we settled all three in one meeting instead of finding them as production bugs. I make each ask small and exact, respect that they'll be on call for it, and escalate only after making it easy and asking what's blocking them."</div>
<p><b>Next:</b> at some point you have to show the work to people who were not in any of these meetings. That is a demo.</p>`,
      code: [
        { t: "The contract test used in the run", lang: "Python", src: String.raw`MEMBER = {
    "type": "object",
    "required": ["id", "email", "tier", "updated_at"],
    "properties": {
        "id": {"type": "integer"},
        "email": {"type": "string", "pattern": "^[^@]+@[^@]+$"},
        "tier": {"enum": ["bronze", "silver", "gold"]},
        "updated_at": {"type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[+-]\\d{2}:\\d{2})$"},
    },
}

# Samples as the CRM team pasted them (illustrative)
SAMPLES = [
    {"id": 42, "email": "priya.n@riversidefc.example", "tier": "gold", "updated_at": "2026-12-01T18:04:11Z"},
    {"id": "43", "email": "sam.k@riversidefc.example", "tier": "silver", "updated_at": "2026-12-01T18:05:02Z"},
    {"id": 44, "email": "j.osei@riversidefc.example", "tier": "Gold", "updated_at": "2026-12-01T18:06:40Z"},
    {"id": 45, "email": None, "tier": "bronze", "updated_at": "01/12/2026 18:07"},
    {"id": 46, "email": "l.rao@riversidefc.example", "tier": "bronze", "updated_at": "2026-12-01T23:37:59+05:30"},
]

v = jsonschema.Draft7Validator(MEMBER)
results = []
for s in SAMPLES:
    errs = [(".".join(map(str, e.path)) or "(record)") + ": " +
            (repr(e.instance) + " is not ISO 8601 with a timezone" if e.validator == "pattern" and "updated_at" in e.path else e.message)
            for e in v.iter_errors(s)]
    results.append({"id": s["id"], "ok": not errs, "errors": errs})` }
      ],
      quiz: [
        { q: "When is the best time to run the customer's sample records through your schema?", o: ["After go-live, when issues appear", "In the first week, before building on assumptions", "Never; trust the docs", "Only if a bug is reported"], a: 1, why: "In the run three of five samples failed for three different reasons. Found in week one, each is a five-minute decision; found in production, each is a lesson-7 bug." },
        { q: "A customer engineer says your integration will put them on call. Best response?", o: ["Tell their manager they're blocking", "Show how it fails safely, offer a kill switch and to carry the pager during the pilot", "Ignore it", "Promise it will never fail"], a: 1, why: "The concern is reasonable. Addressing it concretely removes the reason to resist." },
        { q: "An ask has been stuck for a week. What do you do first?", o: ["Escalate to their VP", "Check the ask is small and exact, then ask the owner what is blocking them", "Do the change yourself in their system", "Wait longer"], a: 1, why: "Most stalls are unclear or large asks. Escalation comes after making it easy, and frames a shared risk." }
      ]
    },
    {
      t: "Demo craft and technical presentations",
      zero: `<p>The last lesson was about the engineers you work with every day. A demo is for the people who decide: the head of scouting, the club's CTO, the executive who complained about the stats panel. Demos fail in boring ways: an expired token, a service someone restarted, slow data. So before every demo we run a <b>preflight</b>: a script that walks the exact path the demo will take and times each step. Thirty minutes before a Riverside demo, the real output was:</p>
<div class="tbl"><table><thead><tr><th>Check</th><th>Time</th><th>Result</th><th>Detail</th></tr></thead><tbody><tr><td>IdP discovery document</td><td>2 ms</td><td><b>PASS</b></td><td>HTTP 200</td></tr><tr><td>Login: PKCE flow to scouting API</td><td>8 ms</td><td><b>PASS</b></td><td>HTTP 200</td></tr><tr><td>Events API answers for demo match rfc-2026-114</td><td>1 ms</td><td><b>PASS</b></td><td>HTTP 200</td></tr><tr><td>Stats panel: possession</td><td>1003 ms</td><td><b>FAIL</b></td><td>HTTP 504 upstream did not answer within 1.0 s</td></tr><tr><td>Webhook receiver verifies a signed event</td><td>2 ms</td><td><b>PASS</b></td><td>HTTP 200</td></tr></tbody></table></div>
<p>The stats panel would have hung for a second and then shown a gateway error in front of the club, the exact 504 from lesson 3. We switched that panel to a fixture (a recorded real response, served locally) and ran the preflight again:</p>
<div class="tbl"><table><thead><tr><th>Check</th><th>Time</th><th>Result</th><th>Detail</th></tr></thead><tbody><tr><td>IdP discovery document</td><td>2 ms</td><td><b>PASS</b></td><td>HTTP 200</td></tr><tr><td>Login: PKCE flow to scouting API</td><td>6 ms</td><td><b>PASS</b></td><td>HTTP 200</td></tr><tr><td>Events API answers for demo match rfc-2026-114</td><td>1 ms</td><td><b>PASS</b></td><td>HTTP 200</td></tr><tr><td>Stats panel: possession</td><td>2 ms</td><td><b>PASS</b></td><td>HTTP 200</td></tr><tr><td>Webhook receiver verifies a signed event</td><td>1 ms</td><td><b>PASS</b></td><td>HTTP 200</td></tr></tbody></table></div>
<p>All five checks passed. In the demo we said out loud: "The stats panel is showing data recorded on 20 December; the live service is being tuned." That sentence costs nothing, and it is honest.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 440" role="img" aria-label="Demo preflight: five checks along the exact demo path, the failing stats panel switched to a fixture, then the 15-minute demo"><g data-s="1"><use href="#i-gear" x="16" y="4" width="32" height="32" class="ico"/><text class="t-b" x="56" y="26">Preflight: walk the exact demo path, time each step</text><rect class="n" x="16" y="48" width="300" height="28" rx="6"/><text class="t-s" x="28" y="67">IdP discovery document</text><rect class="n" x="16" y="80" width="300" height="28" rx="6"/><text class="t-s" x="28" y="99">Login: PKCE flow to scouting API</text><rect class="n" x="16" y="112" width="300" height="28" rx="6"/><text class="t-s" x="28" y="131">Events API, demo match rfc-2026-114</text><rect class="n" x="16" y="144" width="300" height="28" rx="6"/><text class="t-s" x="28" y="163">Stats panel: possession</text><rect class="n" x="16" y="176" width="300" height="28" rx="6"/><text class="t-s" x="28" y="195">Webhook receiver verifies a signed event</text></g><g data-s="2"><text class="t-s" x="332" y="40">run 1</text><rect class="n-ok" x="332" y="48" width="176" height="28" rx="6"/><text class="t-m" x="342" y="67">2 ms</text><text class="t-b" x="498" y="67" text-anchor="end">PASS</text><rect class="n-ok" x="332" y="80" width="176" height="28" rx="6"/><text class="t-m" x="342" y="99">8 ms</text><text class="t-b" x="498" y="99" text-anchor="end">PASS</text><rect class="n-ok" x="332" y="112" width="176" height="28" rx="6"/><text class="t-m" x="342" y="131">1 ms</text><text class="t-b" x="498" y="131" text-anchor="end">PASS</text><rect class="n-warn" x="332" y="144" width="176" height="28" rx="6"/><text class="t-m" x="342" y="163">1003 ms</text><text class="t-b" x="498" y="163" text-anchor="end">FAIL · HTTP 504</text><rect class="n-ok" x="332" y="176" width="176" height="28" rx="6"/><text class="t-m" x="342" y="195">2 ms</text><text class="t-b" x="498" y="195" text-anchor="end">PASS</text></g><g data-s="3"><path class="ln" d="M 420 207 L 420 220"/><rect class="n-ai" x="332" y="222" width="372" height="30" rx="6"/><text class="t-s" x="344" y="242">stats panel → fixture: a recorded real response, served locally</text></g><g data-s="4"><text class="t-s" x="524" y="40">run 2</text><rect class="n-ok" x="524" y="48" width="176" height="28" rx="6"/><text class="t-m" x="534" y="67">2 ms</text><text class="t-b" x="690" y="67" text-anchor="end">PASS</text><rect class="n-ok" x="524" y="80" width="176" height="28" rx="6"/><text class="t-m" x="534" y="99">6 ms</text><text class="t-b" x="690" y="99" text-anchor="end">PASS</text><rect class="n-ok" x="524" y="112" width="176" height="28" rx="6"/><text class="t-m" x="534" y="131">1 ms</text><text class="t-b" x="690" y="131" text-anchor="end">PASS</text><rect class="n-ok" x="524" y="144" width="176" height="28" rx="6"/><text class="t-m" x="534" y="163">2 ms</text><text class="t-b" x="690" y="163" text-anchor="end">PASS</text><rect class="n-ok" x="524" y="176" width="176" height="28" rx="6"/><text class="t-m" x="534" y="195">1 ms</text><text class="t-b" x="690" y="195" text-anchor="end">PASS</text></g><g data-s="5"><use href="#i-person" x="16" y="262" width="36" height="36" class="ico"/><text class="t" x="62" y="282">“The stats panel is showing data recorded on 20 December;</text><text class="t" x="62" y="300">the live service is being tuned.”</text><text class="t-n" x="62" y="318">said out loud in the demo</text></g><g data-s="6"><text class="t-b" x="16" y="342">The 15-minute demo</text><rect class="n" x="16" y="350" width="87.7333" height="52" rx="6"/><text class="t-b" x="59.8667" y="372" text-anchor="middle">Problem</text><text class="t-s" x="59.8667" y="390" text-anchor="middle">their words</text><rect class="n" x="107.733" y="350" width="87.7333" height="52" rx="6"/><text class="t-b" x="151.6" y="372" text-anchor="middle">Before</text><text class="t-s" x="151.6" y="390" text-anchor="middle">one slide</text><rect class="n-ai" x="199.467" y="350" width="317.067" height="52" rx="6"/><text class="t-b" x="358" y="372" text-anchor="middle">The live path</text><text class="t-s" x="358" y="390" text-anchor="middle">SSO login, a real player, the sources</text><rect class="n" x="520.533" y="350" width="87.7333" height="52" rx="6"/><text class="t-b" x="564.4" y="372" text-anchor="middle">Numbers</text><text class="t-s" x="564.4" y="390" text-anchor="middle">measured</text><rect class="n-ok" x="612.267" y="350" width="87.7333" height="52" rx="6"/><text class="t-b" x="656.133" y="372" text-anchor="middle">The ask</text><text class="t-s" x="656.133" y="390" text-anchor="middle">with a date</text><text class="t-n" x="16" y="420" text-anchor="start">0</text><text class="t-n" x="105.733" y="420" text-anchor="middle">2</text><text class="t-n" x="197.467" y="420" text-anchor="middle">4</text><text class="t-n" x="518.533" y="420" text-anchor="middle">11</text><text class="t-n" x="610.267" y="420" text-anchor="middle">13</text><text class="t-n" x="702" y="420" text-anchor="end">15</text><text class="t-s" x="360" y="436" text-anchor="middle">minutes</text></g></svg>`, steps: ["Thirty minutes before a Riverside demo, a preflight script walks the exact path the demo will take and times each step: five checks, from the IdP discovery document to the webhook receiver.", "Run 1: four checks pass in 1 to 8 ms, but the stats panel fails after 1003 ms with HTTP 504, the gateway timeout from lesson 3. In the room it would have hung for a second and then shown a gateway error.", "So that one panel is switched to a fixture: a recorded real response, served locally. Nothing else changes.", "Run 2: all five checks pass, the stats panel in 2 ms.", "And it is said out loud: the stats panel is showing data recorded on 20 December; the live service is being tuned. That sentence costs nothing and it is honest.", "The demo itself replays their problem and shows it solved, in 15 minutes (an illustrative structure): their problem (0–2), before (2–4), the live path with SSO login, a real player and the sources (4–11), the measured numbers (11–13), and the decision you need, with a date (13–15)."], cap: "The real preflight runs before a demo, the fix that made all five checks pass, and the 15-minute structure the demo follows." },
      how: `<h4>A demo that lands</h4>
<p>A customer demo is not a feature tour. It replays their problem, in their words, and shows it solved. A 15-minute structure for the scouting assistant (illustrative):</p>
<div class="tbl"><table><thead><tr><th>Minutes</th><th>Part</th><th>What you show</th></tr></thead><tbody>
<tr><td>0–2</td><td>Their problem</td><td>The quote and baseline from discovery (Stage 1): "Writing a scouting report takes an analyst most of a day."</td></tr>
<tr><td>2–4</td><td>Before</td><td>The current workflow, in one slide.</td></tr>
<tr><td>4–11</td><td>The live path</td><td>Log in with club SSO (lesson 1), ask for a report on a real player, open the sources.</td></tr>
<tr><td>11–13</td><td>The numbers</td><td>Measured results from the pilot, and what is not done yet.</td></tr>
<tr><td>13–15</td><td>The ask</td><td>The decision you need from them, with a date.</td></tr>
</tbody></table></div>
<h4>Preparing</h4>
<ul>
<li><b>Script the path</b> click by click, and run the preflight against that path, not against "the system".</li>
<li><b>Seed demo data</b> you control, and keep a reset script so the second run looks like the first.</li>
<li><b>Record a backup video</b> of the full path the day before.</li>
<li><b>Do a dry run</b> with a colleague playing the sceptical CTO.</li>
<li><b>Prepare for the room</b>: execs want outcome and risk; engineers want how it works and how it fails. Have the architecture diagram ready but do not lead with it.</li>
</ul>`,
      deep: `<h4>When the demo breaks anyway</h4>
<p>Say what happened in one sentence, switch to the backup (the recording, or the fixture), and continue. "The live service didn't answer in time; here is the same step recorded yesterday." Then, after the demo, send the cause and the fix. Audiences forgive failures that are handled calmly; they do not forgive pretending.</p>
<h4>Honesty about what is real</h4>
<p>Say which parts are live, which are recorded and which are mock-ups. A demo that hides a fixture is a promise you did not mean to make, and it becomes a support ticket after the contract is signed. "This panel uses recorded data" is a perfectly good sentence.</p>
<h4>Questions you cannot answer</h4>
<p>"I don't know; I'll find out and reply by Thursday" is a strong answer when you follow up. Write every such question down during the demo and send all the answers in one email.</p>
<h4>Technical presentations to engineers</h4>
<p>For the customer's engineering team, lead with the architecture and the data flow (lesson 9's inventory), then failure modes: what happens on 429, on a lost webhook, on an expired certificate. Engineers trust a system more when you show how it fails safely. Interview presentation rounds ("present a project you built") have their own lesson: Stage 4, lesson 6.</p>
<h4>A thin front end for the pilot: a sidebar that streams</h4>
<p>Stage 1 found that staff adopt a tool when it sits where they already work. Most helpdesks and CRMs let a small web page run in a panel beside the ticket (Zendesk calls these apps in the ticket sidebar; Salesforce uses Lightning components). That page is ordinary HTML and JavaScript calling your backend, and FDE job posts ask for exactly this front-end work. We built one: a 27-line page and a 51-line Python server that answers from a bookings table with a scripted stand-in for the model, so it runs without an API key. Reading the stream with a small script, real output:</p>
<pre class="snip">Content-Type: text/event-stream
sources: ["hospitality bookings, HB000431"]
token events: 11   first token after 53 ms   complete after 457 ms
answer: Booking HB000431 is on 2026-12-16: dine package for 6 guests.</pre>
<p>The answer streams with <b>Server-Sent Events</b> (SSE): one long HTTP response of type <code>text/event-stream</code> in which the server writes small blocks such as <code>event: token</code> followed by <code>data: {"t": "Bookin"}</code> and a blank line. The browser's built-in <code>EventSource</code> reads them as they arrive. The user sees words after 53 ms instead of waiting 457 ms for the whole answer (Core 4, lesson 2 covers the protocol). We then loaded the real page in headless Chrome and read the finished page back:</p>
<pre class="snip">&lt;div id="a" aria-live="polite"&gt;Booking HB000431 is on 2026-12-16: dine package for 6 guests.&lt;/div&gt;&lt;div id="src"&gt;Source: hospitality bookings, HB000431&lt;/div&gt;</pre>
<p>The rule that matters most: <b>model output is untrusted text</b>. A retrieved document can contain HTML that someone planted (prompt injection, AI Module 8). We made the stand-in model return a CRM note containing <code>&lt;img src=x onerror="document.body.dataset.pwned=1"&gt;</code> and rendered it two ways. With <code>textContent</code> (our page) Chrome showed the tag as literal text and the body stayed clean. With an <code>innerHTML</code> variant of the page, the image failed to load, its <code>onerror</code> handler ran, and Chrome reported <code>&lt;body data-pwned="1"&gt;</code>: the planted script ran inside the helpdesk, with the agent's session.</p>
<ul>
<li><b>Render as text</b>, or sanitise if you must render Markdown. Add a Content-Security-Policy header, and with scripts in a separate file drop <code>'unsafe-inline'</code>, which would have blocked the handler too.</li>
<li><b>No API keys in the browser.</b> The page calls your backend on the same origin; the backend holds the model key and checks the user's session from single sign-on (lessons 1–2).</li>
<li><b>Proxies buffer streams.</b> Send <code>Cache-Control: no-cache</code> (and <code>X-Accel-Buffering: no</code> for nginx-style proxies), and handle a dropped stream with a clear "try again".</li>
<li><b>Keep it thin.</b> One panel, one action, the source shown. If the customer's own chat tool or our product's interface already fits the workflow, use that instead of a new page.</li>
</ul>`,
      prod: `<ul>
<li><b>Run the preflight</b> the evening before and 30 minutes before. Keep it in the repo next to the demo script.</li>
<li><b>Never demo on a shared environment</b> others deploy to that day. Freeze it or use your own.</li>
<li><b>Send a follow-up within 24 hours</b>: what you showed, the numbers, the open questions with answers, the decision needed.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I open with the customer's own problem and baseline, show the real workflow solved, give measured numbers, and end with a clear ask. Before every demo I run a preflight that walks the exact path and times each dependency; once it caught a stats service timing out half an hour before a demo, so we switched that panel to recorded data and said so in the room. If something breaks live, I say what happened, switch to the backup and follow up with the fix."</div>
<p><b>Next:</b> demos create decisions. The last lesson is about writing those decisions down and reusing what you built.</p>`,
      code: [
        { t: "The preflight used in the run", lang: "Python", src: String.raw`def check(name, fn, budget_ms):
    t = time.perf_counter()
    try:
        detail = fn()
        ok = True
    except Exception as e:
        detail, ok = str(e), False
    ms = round((time.perf_counter() - t) * 1000)
    if ok and ms > budget_ms:
        ok, detail = False, detail + " (slower than " + str(budget_ms) + " ms budget)"
    return {"check": name, "ms": ms, "result": "PASS" if ok else "FAIL", "detail": detail}


def expect(ex, status):
    if ex["status"] != status:
        try:
            why = json.loads(ex["resp_body"]).get("detail", "")
        except ValueError:
            why = ex["resp_body"][:60]
        raise RuntimeError("HTTP " + str(ex["status"]) + " " + why)
    return "HTTP " + str(status)


def login_flow():
    v = secrets.token_urlsafe(48)
    ch = L1.b64url(hashlib.sha256(v.encode()).digest())
    q = {"response_type": "code", "client_id": L1.CLIENT_ID, "redirect_uri": L1.REDIRECT, "scope": "openid reports.read",
         "state": "s", "nonce": "n", "code_challenge": ch, "code_challenge_method": "S256"}
    loc = dict(call("GET", L1.AS_URL + "/authorize?" + urllib.parse.urlencode(q))["resp_headers"])["Location"]
    code = dict(urllib.parse.parse_qsl(urllib.parse.urlsplit(loc).query))["code"]
    tok = json.loads(call("POST", L1.AS_URL + "/token", {"Content-Type": "application/x-www-form-urlencoded"},
                          urllib.parse.urlencode({"grant_type": "authorization_code", "code": code, "client_id": L1.CLIENT_ID,
                                                  "redirect_uri": L1.REDIRECT, "code_verifier": v}))["resp_body"])
    return expect(call("GET", L1.API_URL + "/v1/scouting-reports", {"Authorization": "Bearer " + tok["access_token"]}), 200)


def signed_webhook():
    body, ts = b'{"id":"evt_demo_1","type":"ticket.purchased"}', str(int(time.time()))
    sig = hmac.new(b"demo-secret-not-real", ts.encode() + b"." + body, hashlib.sha256).hexdigest()
    return expect(call("POST", "http://127.0.0.1:18741/webhooks/ticketing",
                       {"Webhook-Id": "evt_demo_" + ts, "Webhook-Signature": "t=" + ts + ",v1=" + sig}, body), 200)


W = {"Authorization": "Bearer tok_ops_demo"}
CHECKS = [
    ("IdP discovery document", lambda: expect(call("GET", L1.AS_URL + "/.well-known/openid-configuration"), 200), 300),
    ("Login: PKCE flow to scouting API", login_flow, 800),
    ("Events API answers for demo match rfc-2026-114", lambda: expect(call("GET", L3.GW + "/v1/matches/rfc-2026-114/events", W), 200), 300),
    ("Stats panel: possession", lambda: expect(call("GET", L3.GW + "/v1/stats/possession", W), 200), 500),
    ("Webhook receiver verifies a signed event", signed_webhook, 300),
]` },
        { t: "The sidebar page: EventSource, rendered with textContent", lang: "HTML", src: String.raw`<!doctype html>
<html><head><meta charset="utf-8"><title>Riverside assistant</title>
<style>body{font:14px system-ui;margin:12px;max-width:360px} #a{white-space:pre-wrap;border:1px solid #ccc;padding:8px;min-height:3em}
#src{color:#555;font-size:12px}</style></head>
<body>
<form id="f"><input id="q" size="30" value="When is booking HB000431 and how many guests?"><button>Ask</button></form>
<div id="a" aria-live="polite"></div><div id="src"></div><div id="st"></div>
<script>
const params = new URLSearchParams(location.search);
function ask(q) {
  const a = document.getElementById("a"), st = document.getElementById("st");
  a.textContent = ""; st.textContent = "thinking…";
  const t0 = performance.now();
  const es = new EventSource("/api/ask?q=" + encodeURIComponent(q));     // same origin: the session cookie goes along
  es.addEventListener("token", e => {
    if (!a.textContent) st.dataset.ttft = Math.round(performance.now() - t0);
    a.textContent += JSON.parse(e.data).t;              // textContent, never innerHTML: model text is untrusted
  });
  es.addEventListener("sources", e => {
    document.getElementById("src").textContent = "Source: " + JSON.parse(e.data).join(", ");
  });
  es.addEventListener("done", () => { es.close(); st.textContent = "done in " + Math.round(performance.now() - t0) + " ms"; });
  es.onerror = () => { es.close(); st.textContent = "Connection lost. Try again."; };
}
document.getElementById("f").onsubmit = e => { e.preventDefault(); ask(document.getElementById("q").value); };
if (params.get("q")) { document.getElementById("q").value = params.get("q"); ask(params.get("q")); }
</script></body></html>` },
        { t: "The thin backend: serves the page and streams the answer with SSE (scripted stand-in for the model)", lang: "Python", src: String.raw`# server.py: the pilot's thin backend. Serves the sidebar page and streams answers with Server-Sent Events.
# The "model" is a scripted fake that answers from the bookings table, so this runs with no API key.
import json, sqlite3, sys, time, urllib.parse, re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

DB = sys.argv[2]                      # the warehouse loaded by the nightly pipeline
PAGES = {"/": open("index.html", "rb").read(), "/unsafe": open("unsafe.html", "rb").read()}

def fake_llm(question):
    """Stands in for a streaming model call: yields the answer a few characters at a time."""
    m = re.search(r"HB\d{6}", question)
    row = m and sqlite3.connect(DB).execute(
        "SELECT booking_ref, booking_date, package, guests FROM bookings WHERE booking_ref=?", (m.group(0),)).fetchone()
    if "inject" in question:          # a retrieved document that tries to inject HTML into the page
        text = 'Note from the CRM: <img src=x onerror="document.body.dataset.pwned=1"> call the member back.'
        src = ["crm-note-17"]
    elif row:
        text = "Booking %s is on %s: %s package for %d guests." % (row[0], row[1], row[2].lower(), row[3])
        src = ["hospitality bookings, " + row[0]]
    else:
        text, src = "I could not find that booking.", []
    for i in range(0, len(text), 6):
        time.sleep(0.04)              # a real model streams tokens at roughly this pace
        yield text[i:i + 6]
    yield {"sources": src}

class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        u = urllib.parse.urlsplit(self.path)
        if u.path in PAGES:
            self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline'")
            self.end_headers(); self.wfile.write(PAGES[u.path]); return
        if u.path == "/api/ask":
            q = dict(urllib.parse.parse_qsl(u.query)).get("q", "")
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream")
            self.send_header("Cache-Control", "no-cache")
            self.send_header("X-Accel-Buffering", "no")      # tell nginx-style proxies not to buffer the stream
            self.end_headers()
            for piece in fake_llm(q):
                if isinstance(piece, dict):
                    self.wfile.write(b"event: sources\ndata: " + json.dumps(piece["sources"]).encode() + b"\n\n")
                else:
                    self.wfile.write(b"event: token\ndata: " + json.dumps({"t": piece}).encode() + b"\n\n")
                self.wfile.flush()
            self.wfile.write(b"event: done\ndata: {}\n\n"); self.wfile.flush(); return
        self.send_response(404); self.end_headers()

ThreadingHTTPServer(("127.0.0.1", int(sys.argv[1])), H).serve_forever()` }
      ],
      quiz: [
        { q: "What should a demo preflight check?", o: ["That the servers are up", "The exact path the demo will take, each dependency on it, with a time budget", "Only the login page", "Unit tests"], a: 1, why: "'Servers up' missed nothing in the run except the one thing that mattered: the stats path answered with 504 after 1 second." },
        { q: "Part of the demo uses recorded data. What do you do?", o: ["Hide it", "Say so clearly in the demo", "Remove that part", "Claim it's live"], a: 1, why: "Hidden fixtures turn into broken promises after signing. One honest sentence avoids that." },
        { q: "The live demo fails. Best move?", o: ["Debug it live", "Say what happened in one sentence, switch to the backup and follow up afterwards", "End the meeting", "Blame the customer's network"], a: 1, why: "Calm handling and a backup keep the meeting on track; the follow-up keeps trust." },
{ q: "Your sidebar appends streamed model text with innerHTML. A retrieved CRM note contains an image tag with an onerror handler. What happened in the headless Chrome test?", o: ["The tag was shown as text", "The handler ran inside the page, with the agent's session", "The browser blocked SSE", "The server rejected the note"], a: 1, why: "innerHTML parses model output as HTML, so the planted handler executed (body data-pwned=1). textContent showed the same note as harmless literal text. Model output is untrusted input." }
      ]
    },
    {
      t: "Decision docs and starter templates for engagements",
      zero: `<p>The demo in the last lesson ended with a question from Riverside's CTO: "Should we keep polling the ticketing system, or switch to webhooks?" The answer belongs in a <b>decision doc</b>: a one-page record of a choice, the options, the evidence and who decided. Here is ours, with numbers from this module's runs (the change volume is an assumption, labelled as such):</p>
<div class="worked"><b>Decision: keep Riverside member data in sync</b><br>
<b>Need:</b> new members visible in the assistant within 5 minutes. <b>Decide by:</b> Friday. <b>Owner:</b> FDE; approver: club CTO.<br><br>
<b>Facts from our runs.</b> A full read is 11 pages of 100 (1,050 members). At the API's 4 requests per second, a full read takes at least 11 ÷ 4 = 2.75 s. Lesson 4: both pagination styles kept 5 deleted members. Lesson 7: the incremental "updated since" query missed 14 of 63 new members until we added an overlap.<br><br>
<b>Option 1: full re-read every 5 minutes.</b> 11 requests × 288 runs a day = <b>3,168 requests/day</b>. Simple, catches deletes, up to 5 minutes stale.<br>
<b>Option 2: webhooks + nightly reconciliation.</b> Assume 500 member changes a day (assumption: to be confirmed by the club). 500 deliveries + 11 requests for the nightly full comparison = <b>511 requests/day</b>. Fresh in seconds; the reconciliation catches lost deliveries and deletes.<br><br>
<b>Recommendation:</b> Option 2. <b>Risks:</b> the ticketing platform publishes no SLA (service-level agreement) for webhook delivery; reconciliation limits the damage to one day. <b>Reversible?</b> Yes: Option 1 is the fallback and uses the same connector.</div>
<p>A decision doc makes a choice reviewable later, by someone who was not in the room, including you in six months.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 440" role="img" aria-label="A decision doc built from this module's real numbers: the need, the facts, two options with their arithmetic, and the recommendation"><g data-s="1"><use href="#i-person" x="16" y="8" width="36" height="36" class="ico"/><text class="t-l" x="62" y="28">“Keep polling the ticketing system, or switch to webhooks?”</text><text class="t-n" x="62" y="48">Riverside's CTO, after the demo</text><rect class="n-ai" x="16" y="62" width="688" height="30" rx="10"/><text class="t-s" x="28" y="82">Need: new members visible within 5 minutes · decide by Friday · owner: FDE · approver: club CTO</text></g><g data-s="2"><rect class="n" x="16" y="104" width="688" height="100" rx="10"/><text class="t-b" x="28" y="124">Facts from our runs</text><text class="t-s" x="28" y="146">A full read is 11 pages of 100 (1,050 members). At 4 requests per second: at least 11 ÷ 4 = 2.75 s.</text><text class="t-s" x="28" y="166">Lesson 4: both pagination styles kept 5 deleted members.</text><text class="t-s" x="28" y="186">Lesson 7: the incremental “updated since” query missed 14 of 63 new members until the overlap fix.</text></g><g data-s="3"><rect class="n" x="16" y="222" width="332" height="132" rx="10"/><text class="t-b" x="28" y="242">Option 1: full re-read every 5 minutes</text><text class="t-m" x="28" y="262">11 requests × 288 runs a day</text><rect class="bar-ai" x="28" y="272" width="170" height="16" rx="3"/><text class="t-n" x="204" y="285">3,168 requests/day</text><text class="t-s" x="28" y="308">simple, catches deletes</text><text class="t-s" x="28" y="324">up to 5 minutes stale</text></g><g data-s="4"><rect class="n" x="372" y="222" width="332" height="132" rx="10"/><text class="t-b" x="384" y="242">Option 2: webhooks + nightly reconciliation</text><text class="t-m" x="384" y="262">500 deliveries + 11 for the nightly check</text><rect class="bar-ai" x="384" y="272" width="27.4211" height="16" rx="3"/><text class="t-n" x="417.421" y="285">511 requests/day</text><text class="t-s" x="384" y="308">fresh in seconds; reconciliation catches</text><text class="t-s" x="384" y="324">lost deliveries and deletes</text><text class="t-s" x="384" y="340">500 changes a day is an assumption</text></g><g data-s="5"><rect class="n-ok" x="16" y="366" width="688" height="68" rx="10"/><use href="#i-check" x="28" y="378" width="30" height="30" class="ico-ok"/><text class="t-b" x="70" y="386">Recommendation: Option 2</text><text class="t-s" x="70" y="405">Risk: the platform publishes no SLA for webhook delivery; the reconciliation limits the damage to one day.</text><text class="t-s" x="70" y="423">Reversible? Yes: Option 1 is the fallback and uses the same connector.</text></g></svg>`, steps: ["After the demo, Riverside's CTO asks: keep polling, or switch to webhooks? A decision doc starts with the need as a number (new members visible within 5 minutes), a deadline (Friday) and who owns and approves it.", "Then the facts, measured in this module: a full read is 11 pages of 100 for 1,050 members, at least 11 ÷ 4 = 2.75 s at 4 requests per second. Both pagination styles kept 5 deleted members (lesson 4), and the incremental query missed 14 of 63 until the overlap fix (lesson 7).", "Option 1: re-read everything every 5 minutes. 11 requests × 288 runs a day = 3,168 requests a day. Simple and it catches deletes, but data can be up to 5 minutes stale.", "Option 2: webhooks plus a nightly reconciliation. Assuming 500 member changes a day (labelled as an assumption, to be confirmed by the club): 500 deliveries + 11 requests = 511 requests a day, fresh in seconds.", "Recommendation: Option 2, with its risk (no published SLA, the service-level agreement, for webhook delivery; reconciliation limits the damage to one day) and whether it can be undone: yes, Option 1 is the fallback."], cap: "The module's decision doc, one section at a time: need, measured facts, options with the arithmetic shown, recommendation with risk and reversibility." },
      how: `<h4>The template</h4>
<ol>
<li><b>Title as a decision</b> ("Keep member data in sync"), not a topic ("Webhooks").</li>
<li><b>Context and need</b>: the requirement with a number (5 minutes), and the deadline.</li>
<li><b>Options</b>: two to four real ones, including "do nothing" when it is real.</li>
<li><b>Criteria</b>: what matters here (freshness, load on their API, correctness, effort, reversibility), agreed before you compare.</li>
<li><b>Evidence</b>: measured numbers where you have them, assumptions labelled where you don't, arithmetic shown so anyone can redo it.</li>
<li><b>Recommendation, risks and reversibility</b>: what could go wrong and how you would undo it.</li>
<li><b>Owner, approver, date, status</b>: proposed, accepted, superseded.</li>
</ol>
<p>Keep it to one or two pages. Link the long analysis rather than pasting it.</p>
<h4>When to write one</h4>
<p>Write one when a choice is expensive to reverse, affects the customer's systems or contract, or will be questioned later: hosting model (lesson 8), sync strategy (above), build a custom feature vs push for a product change. Do not write one for choices you can undo in an afternoon. How to judge technical choices from the customer's side is Stage 1, lesson 8.</p>`,
      deep: `<h4>A starter kit from this module</h4>
<p>Every engagement needs the same pieces. We copied this module's scripts into a starter kit; this is its real file listing with line counts:</p>
<pre class="snip">  178 ./api/status_codes_mock.py
  194 ./auth/oauth_pkce_mock.py
  130 ./auth/scim_mock.py
   75 ./common.py
  125 ./connectors/incremental_sync.py
  165 ./connectors/paginated_connector.py
   39 ./contracts/member_contract_test.py
  124 ./debug/diag.py
   87 ./demo/preflight.py
    5 ./deploy/airgap/Dockerfile
   22 ./deploy/airgap/make_bundle.sh
    6 ./deploy/chart/riverside-assistant/Chart.yaml
   59 ./deploy/chart/riverside-assistant/templates/deployment.yaml
   25 ./deploy/chart/riverside-assistant/templates/networkpolicy.yaml
   39 ./deploy/chart/riverside-assistant/values.schema.json
   22 ./deploy/chart/riverside-assistant/values.yaml
   62 ./deploy/check_deploy.py
   74 ./deploy/terraform/main.tf
   66 ./security/log_scan.py
   97 ./webhooks/receiver/main.go
   63 ./webhooks/send_test_events.py
 1657 total</pre>
<p>21 files. Each is something you would otherwise rewrite at every customer: mocks to develop against before the customer's sandbox exists (auth, API, webhooks), a connector skeleton with checkpoints, the diag command, a Helm chart with a values schema, an air-gap bundle script, a log scanner for the security questionnaire, a contract test and a demo preflight.</p>
<h4>Rules for a reusable kit</h4>
<ul>
<li><b>Everything customer-specific is configuration</b>: URLs, CA bundles, limits, schemas. If you edit code per customer, it is not a kit.</li>
<li><b>No secrets, no customer data</b> in the repository. The demo values here are fake on purpose (<code>whsec_demo_not_a_real_secret</code>).</li>
<li><b>Each piece has a test or a runnable demo</b>, like the ones in this module, so the next FDE can trust it.</li>
<li><b>Check licences</b> before copying code from an engagement into a shared kit; work done for a customer may belong to them.</li>
</ul>
<h4>Build custom vs push for a product change</h4>
<p>This is the decision FDEs face most. Ask: how many customers need it (one, or a pattern across three)? Is it configuration or code? Who maintains it after you leave? A custom script for one customer is fine if it is small, owned and documented. When the third customer asks for the same thing, write the decision doc for the product team, with the three customers as evidence.</p>
<h4>Shipping the integration as an MCP server, and procedures as Agent Skills</h4>
<p>Frontier-lab FDE roles list "MCP servers, sub-agents and agent skills" as the things you deliver. The <b>Model Context Protocol</b> (MCP) is a standard way to expose tools to any AI application that supports it; AI Module 6 teaches it (lesson 8), how to secure it (lesson 11) and Agent Skills (lesson 15). Here is the customer-integration view: we wrapped the rate-limited ticketing API from lesson 4 as an MCP server with the official Python SDK (<code>mcp</code> 2.4.1, local stdio transport) and called it the way an agent host would. Real output:</p>
<pre class="snip">tool: find_members | readOnlyHint: True
  input: {"tier": {"enum": ["gold", "silver", "bronze"], "type": "string"}, "max_results": {"default": 20, "type": "integer"}}
call tier=gold     max=150 -> {"tier":"gold","count":150,"members":[{"id":9,"name":"Member 9"},...
call tier=silver   max=5   -> {"tier":"silver","count":5,...
call tier=platinum max=5   -> ERROR Error executing tool find_members: 1 validation error for find_membersArguments tier   Input should be 'gold', ...
call tier=bronze   max=5   -> {"tier":"bronze","count":5,...
call tier=gold     max=5   -> {"tier":"gold","count":5,...
call tier=silver   max=5   -> {"tier":"silver","count":5,...
call tier=bronze   max=5   -> ERROR ... Call budget used up (5 calls per 10 s). Wait, or narrow the question.</pre>
<p>and the server's audit log, one line per call:</p>
<pre class="snip">{"tool": "find_members", "args": {"tier": "gold", "max_results": 150}, "outcome": "ok", "rows": 150, "api_pages": 2}
{"tool": "find_members", "args": {"tier": "silver", "max_results": 5}, "outcome": "ok", "rows": 5, "api_pages": 1}
{"tool": "find_members", "args": {"tier": "bronze", "max_results": 5}, "outcome": "ok", "rows": 5, "api_pages": 1}
{"tool": "find_members", "args": {"tier": "gold", "max_results": 5}, "outcome": "ok", "rows": 5, "api_pages": 1}
{"tool": "find_members", "args": {"tier": "silver", "max_results": 5}, "outcome": "ok", "rows": 5, "api_pages": 1}
{"tool": "find_members", "args": {"tier": "bronze", "max_results": 5}, "outcome": "refused: budget"}</pre>
<p>(timestamps removed). Each design choice answers a question the customer's security team will ask:</p>
<ul>
<li><b>The credential stays on the server.</b> The club's read-only API key is in the server's environment; the model and the chat never see it.</li>
<li><b>One narrow, read-only tool</b>, marked <code>readOnlyHint</code>, with the allowed tiers as an enum in the schema. The invalid tier was rejected by validation before our code ran.</li>
<li><b>Least data.</b> The API returns emails; the tool drops them, so they never enter a prompt or a transcript.</li>
<li><b>Two limits.</b> The server honours the API's 429 and <code>Retry-After</code> (the fourth call shows 1 s later in the raw log: it waited), and caps each session at 5 calls per 10 s, so a looping agent cannot burn the club's 4-requests-per-second budget. Budget refusals return a clear message the model can act on.</li>
<li><b>An audit line per call</b> with arguments and outcome, which is what the customer asks for when an agent touches their systems.</li>
</ul>
<p>A local stdio server is trusted like any program the user runs. A remote MCP server, reached over HTTP by many users, needs OAuth as the MCP authorization specification describes, with per-user scopes (AI Module 6, lesson 11). Alongside the server you can ship an <b>Agent Skill</b>: a folder whose <code>SKILL.md</code> holds the procedure ("for membership questions, call find_members; never guess a tier; escalate refunds to a human"). The skill carries the know-how, the MCP server carries the access, and both go in the starter kit.</p>`,
      prod: `<ul>
<li><b>Store decision docs with the code</b> (a <code>decisions/</code> folder) or in the shared wiki the customer can read.</li>
<li><b>Mark superseded decisions</b> instead of deleting them; the history explains the system.</li>
<li><b>Review the kit after each engagement</b>: what did you rewrite? That is the next thing to add.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "For choices that are expensive to reverse I write a one-page decision doc: need with a number, options, criteria, measured evidence with the arithmetic shown, recommendation, risks and reversibility, owner and approver. For a sync choice I compared about 3,200 requests a day for 5-minute polling against about 500 for webhooks plus a nightly reconciliation, and recommended the second because reconciliation also catches deletes. I keep a starter kit of mocks, connector, diag, Helm chart and checks, all configuration-driven and secret-free."</div>
<p><b>Next:</b> one kind of customer system is still missing: the old one with no API at all. Lesson 14 connects to it through files and a scheduled pipeline.</p>`,
      code: [
        { t: "How the starter kit was assembled", lang: "Python", src: String.raw`"""Lesson 13: assemble this module's scripts into a reusable starter kit and list what is in it."""
import os, shutil, subprocess
from common import save, HERE

KIT = os.path.join(HERE, "starter-kit")
MAP = {
    "auth/oauth_pkce_mock.py": "l1_oauth.py", "auth/scim_mock.py": "l2_scim.py", "common.py": "common.py",
    "api/status_codes_mock.py": "l3_status.py", "connectors/paginated_connector.py": "l4_connector.py",
    "connectors/incremental_sync.py": "l7_unrepro.py", "webhooks/receiver/main.go": "webhook/main.go",
    "webhooks/send_test_events.py": "l5_webhook.py", "debug/diag.py": "l6_dev_prod.py",
    "deploy/chart/riverside-assistant/Chart.yaml": "deploy/chart/riverside-assistant/Chart.yaml",
    "deploy/chart/riverside-assistant/values.yaml": "deploy/chart/riverside-assistant/values.yaml",
    "deploy/chart/riverside-assistant/values.schema.json": "deploy/chart/riverside-assistant/values.schema.json",
    "deploy/chart/riverside-assistant/templates/deployment.yaml": "deploy/chart/riverside-assistant/templates/deployment.yaml",
    "deploy/chart/riverside-assistant/templates/networkpolicy.yaml": "deploy/chart/riverside-assistant/templates/networkpolicy.yaml",
    "deploy/terraform/main.tf": "deploy/terraform/main.tf", "deploy/airgap/make_bundle.sh": "deploy/airgap/make_bundle.sh",
    "deploy/airgap/Dockerfile": "deploy/airgap/Dockerfile", "deploy/check_deploy.py": "l8_check_deploy.py",
    "security/log_scan.py": "l9_logscan.py", "contracts/member_contract_test.py": "l11_contract.py",
    "demo/preflight.py": "l12_preflight.py",
}
shutil.rmtree(KIT, ignore_errors=True)
for dst, src in MAP.items():
    os.makedirs(os.path.dirname(os.path.join(KIT, dst)), exist_ok=True)
    shutil.copy(os.path.join(HERE, src), os.path.join(KIT, dst))
listing = subprocess.run("cd " + KIT + " && find . -type f | sort | xargs wc -l", shell=True,
                         capture_output=True, text=True).stdout
save("l13.json", {"listing": listing, "files": len(MAP)})
print(listing)` },
        { t: "members_mcp.py: the ticketing API wrapped as an MCP server (mcp 2.4.1, stdio)", lang: "Python", src: String.raw`# members_mcp.py: Riverside's ticketing API wrapped as an MCP server (stdio), the deliverable an agent uses.
# One read-only tool, the API key kept on the server side, a per-session call budget, an audit line per call.
import json, os, sys, time, urllib.error, urllib.request
from typing import Literal
from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError   # its message reaches the model
from mcp.types import ToolAnnotations

API = os.environ["TICKETING_API"]                 # e.g. http://127.0.0.1:18961
KEY = os.environ["TICKETING_API_KEY"]             # read-only key issued by the club; the model never sees it
AUDIT = open(os.environ.get("AUDIT_LOG", "audit.jsonl"), "a")
CALLS, BUDGET, WINDOW = [], 5, 10.0               # at most 5 tool calls per 10 s per session
mcp = MCPServer("riverside-ticketing", log_level="ERROR")

def audit(**kw):
    AUDIT.write(json.dumps({"ts": round(time.time(), 3), **kw}) + "\n"); AUDIT.flush()

def get(url):
    for _ in range(5):
        req = urllib.request.Request(url, headers={"X-Api-Key": KEY})
        try:
            return json.load(urllib.request.urlopen(req, timeout=5))
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            time.sleep(int(e.headers.get("Retry-After", "1")))      # honour the customer's limit
    raise RuntimeError("ticketing API still rate limited")

@mcp.tool(annotations=ToolAnnotations(read_only_hint=True, open_world_hint=False))
def find_members(tier: Literal["gold", "silver", "bronze"], max_results: int = 20) -> dict:
    """Find club members by membership tier (gold, silver or bronze). Returns ids and names only,
    never emails. max_results is capped at 200."""
    now = time.time()
    CALLS[:] = [t for t in CALLS if t > now - WINDOW]
    if len(CALLS) >= BUDGET:
        audit(tool="find_members", args={"tier": tier, "max_results": max_results}, outcome="refused: budget")
        raise ToolError("Call budget used up (5 calls per 10 s). Wait, or narrow the question.")
    CALLS.append(now)
    max_results = min(max_results, 200)
    out, cursor, pages = [], None, 0
    while len(out) < max_results:
        body = get(API + "/v1/members?tier=" + tier + ("&cursor=" + cursor if cursor else ""))
        pages += 1
        out += [{"id": m["id"], "name": m["name"]} for m in body["data"]]          # drop email: least data
        cursor = body["next_cursor"]
        if not cursor:
            break
    out = out[:max_results]
    audit(tool="find_members", args={"tier": tier, "max_results": max_results}, outcome="ok",
          rows=len(out), api_pages=pages)
    return {"tier": tier, "count": len(out), "members": out[:3], "truncated_in_this_view": len(out) > 3}

if __name__ == "__main__":
    mcp.run()` },
        { t: "client.py: what an agent host does: list tools, call them", lang: "Python", src: String.raw`# client.py: what an agent host does with the server: list tools, then call them.
import asyncio, json, os, sys
from mcp import Client, StdioServerParameters

async def main():
    server = StdioServerParameters(command=sys.executable, args=["members_mcp.py"], env={
        "TICKETING_API": "http://127.0.0.1:18961", "TICKETING_API_KEY": "k_demo_readonly",
        "AUDIT_LOG": "audit.jsonl", "PATH": os.environ.get("PATH", "")})
    async with Client(server) as client:
        for t in (await client.list_tools()).tools:
            print("tool:", t.name, "| readOnlyHint:", t.annotations.read_only_hint)
            print("  input:", json.dumps(t.input_schema["properties"]))
        calls = [("gold", 150), ("silver", 5), ("platinum", 5), ("bronze", 5), ("gold", 5), ("silver", 5), ("bronze", 5)]
        for tier, n in calls:
            r = await client.call_tool("find_members", {"tier": tier, "max_results": n})
            text = r.content[0].text
            print("call tier=%-8s max=%-3d -> %s%s" % (tier, n, "ERROR " if r.is_error else "", text[:110].replace(chr(10), " ")))

asyncio.run(main())` }
      ],
      quiz: [
        { q: "Which belongs in a decision doc?", o: ["Every detail of the analysis", "The need with a number, real options, criteria, evidence with arithmetic, recommendation, risks, reversibility and owner", "Only the recommendation", "Meeting minutes"], a: 1, why: "It must let someone who wasn't there check the reasoning, in one or two pages." },
        { q: "The change volume (500 a day) was not measured. How should it appear?", o: ["Leave it out", "As a labelled assumption, with who will confirm it", "As a fact", "Round it up to look safer"], a: 1, why: "Unlabelled assumptions become 'facts' in later meetings. Labelling them shows what would change the decision." },
        { q: "A third customer asks for the same custom export you built twice before. What now?", o: ["Build it a third time", "Write a decision doc for a product change, with the three customers as evidence", "Refuse", "Copy the code without review"], a: 1, why: "A repeated custom build is a product signal. The doc turns it into a decision the product team can make." },
{ q: "You wrap the customer's ticketing API as an MCP server for their agent. Which design did the lesson's server use?", o: ["Pass the customer's API key to the model so it can call the API directly", "Keep the key server-side, expose one read-only tool with an enum schema, drop emails, cap calls per session and log every call", "Expose every API endpoint as a tool so the agent is flexible", "Skip rate limits because the agent is fast"], a: 1, why: "Each choice answers a security question: no credential in prompts, least privilege, least data, a budget below the customer's API limit, and an audit trail." }
      ]
    },
    {
      t: "Customer systems with no API: legacy databases, file drops and scheduled pipelines",
      zero: `<p>In the last lesson the starter kit collected connectors for systems with APIs. Many customers also run something older. Riverside's hospitality bookings (boxes, lounges, dining) live in a 15-year-old on-premises ERP (enterprise resource planning system) with no API. The usual way in is a file: every night the ERP side exports the day's bookings as a CSV file onto an SFTP server (a file server reached over SSH), and our loader picks it up. We built that whole chain locally and ran it for one week, Monday 14 to Sunday 20 December, with three faults that happen in real life. Real output of our loader:</p>
<pre class="snip">Mon 14 Dec bookings_20261214.csv   195 rows  loaded
Tue 15 Dec bookings_20261215.csv   206 rows  QUARANTINED null rate: amount_inr empty in 33.5% of rows (limit 1%)
Wed 16 Dec bookings_20261216.csv   223 rows  loaded
Thu 17 Dec bookings_20261217.csv   197 rows  QUARANTINED schema: header is ['booking_ref;booking_date;member_no;package;guests;amt']
Fri 18 Dec bookings_20261218.csv   182 rows  loaded
Sat 19 Dec bookings_20261219.csv   136 rows  QUARANTINED checksum: sha256 differs from manifest; row count: 136 rows (manifest 205, recent median 195)
Sun 20 Dec bookings_20261220.csv   217 rows  loaded</pre>
<p>And the same seven files through a loader with no checks, compared with the truth in the ERP:</p>
<div class="tbl"><table><thead><tr><th>Day</th><th>True revenue (₹)</th><th>Loader with no checks</th><th>What happened</th></tr></thead><tbody>
<tr><td>Tue 15</td><td>3,449,400</td><td>2,230,800</td><td>69 empty amounts counted as 0</td></tr>
<tr><td>Thu 17</td><td>3,280,500</td><td>none</td><td>crashed: <code>KeyError: 'amount_inr'</code></td></tr>
<tr><td>Sat 19</td><td>3,449,300</td><td>2,222,200</td><td>136 of 205 rows loaded, no error</td></tr>
</tbody></table></div>
<p>The other four days matched exactly. Only Thursday made a noise; Tuesday and Saturday would have put wrong revenue in front of the club's finance team without a single error. A <b>data-quality check</b> is a test on the data itself, run before loading. <b>Quarantine</b> means moving a failed file aside, unloaded, for a person to look at. This lesson builds the chain and the checks.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 450" role="img" aria-label="A legacy ERP with no API: read-only view, nightly file with manifest, a loader that checks each file, one week of runs and the backfill">
<g data-s="1"><use href="#i-db" x="46" y="20" width="48" height="48" class="ico"/><text class="t-l" x="70" y="90" text-anchor="middle">Legacy ERP</text><text class="t-n" x="70" y="108" text-anchor="middle">1,425 bookings</text><text class="t-n" x="70" y="124" text-anchor="middle">9 columns</text></g>
<g data-s="2"><path class="ar" d="M 104 44 L 136 44"/><rect class="n-ai" x="140" y="20" width="130" height="48" rx="10"/><text class="t-b" x="205" y="49" text-anchor="middle">Read-only view</text><text class="t-n" x="205" y="90" text-anchor="middle">6 columns</text><text class="t-n" x="205" y="106" text-anchor="middle">writes refused</text></g>
<g data-s="3"><path class="ar" d="M 270 44 L 300 44"/><use href="#i-doc" x="304" y="20" width="44" height="44" class="ico"/><text class="t-l" x="326" y="84" text-anchor="middle">Nightly CSV</text><text class="t-n" x="326" y="102" text-anchor="middle">+ manifest</text><text class="t-n" x="326" y="118" text-anchor="middle">rows, sha256</text><path class="ar" d="M 356 44 L 404 44"/><use href="#i-stack" x="410" y="20" width="44" height="44" class="ico"/><text class="t-l" x="432" y="84" text-anchor="middle">SFTP drop</text></g>
<g data-s="4"><path class="ar" d="M 460 44 L 504 44"/><path class="n-ai" d="M 540 18 L 576 44 L 540 70 L 504 44 Z"/><text class="t-b" x="540" y="48" text-anchor="middle">checks</text><text class="t-n" x="540" y="102" text-anchor="middle">checksum, schema,</text><text class="t-n" x="540" y="118" text-anchor="middle">row count, nulls,</text><text class="t-n" x="540" y="134" text-anchor="middle">unique key</text><path class="ar" d="M 576 44 L 624 44"/><use href="#i-db" x="630" y="20" width="44" height="44" class="ico-ok"/><text class="t-l" x="652" y="84" text-anchor="middle">Warehouse</text></g>
<g data-s="5"><text class="t-b" x="20" y="160">One week of nightly runs, 14–20 Dec</text>
<rect class="n-ok" x="20" y="172" width="90" height="66" rx="8"/><text class="t-b" x="65" y="192" text-anchor="middle">Mon</text><text class="t-s" x="65" y="210" text-anchor="middle">195 rows</text><text class="t-s" x="65" y="226" text-anchor="middle">loaded</text>
<rect class="n-warn" x="118" y="172" width="90" height="66" rx="8"/><text class="t-b" x="163" y="192" text-anchor="middle">Tue</text><text class="t-s" x="163" y="210" text-anchor="middle">33.5% null</text><text class="t-s" x="163" y="226" text-anchor="middle">quarantined</text>
<rect class="n-ok" x="216" y="172" width="90" height="66" rx="8"/><text class="t-b" x="261" y="192" text-anchor="middle">Wed</text><text class="t-s" x="261" y="210" text-anchor="middle">223 rows</text><text class="t-s" x="261" y="226" text-anchor="middle">loaded</text>
<rect class="n-warn" x="314" y="172" width="90" height="66" rx="8"/><text class="t-b" x="359" y="192" text-anchor="middle">Thu</text><text class="t-s" x="359" y="210" text-anchor="middle">";" header</text><text class="t-s" x="359" y="226" text-anchor="middle">quarantined</text>
<rect class="n-ok" x="412" y="172" width="90" height="66" rx="8"/><text class="t-b" x="457" y="192" text-anchor="middle">Fri</text><text class="t-s" x="457" y="210" text-anchor="middle">182 rows</text><text class="t-s" x="457" y="226" text-anchor="middle">loaded</text>
<rect class="n-warn" x="510" y="172" width="90" height="66" rx="8"/><text class="t-b" x="555" y="192" text-anchor="middle">Sat</text><text class="t-s" x="555" y="210" text-anchor="middle">136 of 205</text><text class="t-s" x="555" y="226" text-anchor="middle">quarantined</text>
<rect class="n-ok" x="608" y="172" width="90" height="66" rx="8"/><text class="t-b" x="653" y="192" text-anchor="middle">Sun</text><text class="t-s" x="653" y="210" text-anchor="middle">217 rows</text><text class="t-s" x="653" y="226" text-anchor="middle">loaded</text></g>
<g data-s="6"><rect class="n" x="20" y="252" width="680" height="96" rx="10"/><text class="t-b" x="34" y="274">The same files through a loader with no checks (revenue in rupees)</text><text class="t-m" x="34" y="296">Tue: reported 2,230,800, true 3,449,400 (69 empty amounts counted as 0)</text><text class="t-m" x="34" y="316">Thu: crashed with KeyError 'amount_inr'</text><text class="t-m" x="34" y="336">Sat: reported 2,222,200, true 3,449,300 (136 of 205 rows, no error)</text></g>
<g data-s="7"><rect class="n-ai" x="20" y="362" width="330" height="76" rx="10"/><text class="t-b" x="34" y="384">Backfill after the ERP team's fix</text><text class="t-m" x="34" y="406">Tue 206, Thu 197, Sat 205 rows loaded</text><text class="t-m" x="34" y="426">Mon re-run: replaced, not doubled</text></g>
<g data-s="8"><rect class="n-ok" x="370" y="362" width="330" height="76" rx="10"/><use href="#i-check" x="384" y="382" width="36" height="36" class="ico-ok"/><text class="t-b" x="430" y="394">Warehouse 1,425 rows</text><text class="t-m" x="430" y="414">ERP 1,425 rows, 0 empty amounts</text></g>
</svg>`, steps: ["Riverside's hospitality bookings live in a 15-year-old ERP with no API: one table, HOSPBK, with 9 cryptic columns and 1,425 bookings for the week.", "The ERP admin creates a read-only view with only the 6 columns we agreed, renamed and in rupees. Our account is read-only: a DELETE through it failed with 'attempt to write a readonly database'.", "Every night an export job on the ERP side writes that day's rows to a CSV file plus a manifest (row count and SHA-256 checksum) and drops both on an SFTP server.", "Our scheduled loader checks each file before loading it: checksum against the manifest, the agreed header, row count against the manifest and recent days, the share of empty amounts, and unique booking references.", "One week of real runs. Tuesday: 33.5% of amounts empty (limit 1%). Thursday: semicolons and a renamed column. Saturday: the transfer was cut off, 136 of 205 rows. All three were quarantined; four days loaded.", "The same files through a loader with no checks: Tuesday revenue 2,230,800 instead of 3,449,400, Thursday crashed with KeyError 'amount_inr', Saturday 2,222,200 instead of 3,449,300. Two of the three failures were silent.", "The ERP team fixes the export and we backfill: Tuesday 206, Thursday 197 and Saturday 205 rows loaded. Re-running Monday replaced its 195 rows instead of adding them again, because each load replaces the whole day.", "The check that closes the loop: the warehouse holds 1,425 rows, the same as the ERP, with 0 empty amounts."], cap: "A system with no API, connected through a read-only view and nightly files: the loader's checks quarantined three bad days that a loader without checks would have loaded wrong or crashed on (real run)." },
      how: `<h4>The order to try things when there is no API</h4>
<p>Ask in this order, and move down only when the option above is refused:</p>
<ol>
<li><b>An API you did not know about.</b> Old products often have a vendor integration module, a reporting API, or a newer version the customer has not switched on. Ask the ERP vendor before building anything.</li>
<li><b>A read-only database view.</b> The ERP admin creates a view with only the columns you need and a read-only account. You query it on a schedule. Simple and fresh, but you depend on their database and its load.</li>
<li><b>A file export.</b> The ERP side writes a file on a schedule to SFTP or object storage. Loosest coupling: their side never sees our system, and the file is a record of exactly what was sent. This is the most common answer.</li>
<li><b>A message queue or change data capture</b> (reading the database's change log, lesson 5), when the customer already runs one and freshness matters.</li>
<li><b>RPA last.</b> Robotic process automation scripts click through the old screens like a person. It breaks when a screen changes, often runs as a person's account, and is hard to audit. Use it only for a short bridge, with a date to remove it.</li>
</ol>
<h4>Step 1: the read-only view</h4>
<p>The ERP's table is called <code>HOSPBK</code>, with 9 columns including <code>CARD_LAST4</code> and staff notes. We need 6, so the admin creates a view that renames them and converts paise to rupees:</p>
<pre class="snip">CREATE VIEW v_hospitality_bookings AS
  SELECT BK_NO AS booking_ref, BK_DT AS booking_date, CUST_NO AS member_no,
         PKG_CD AS package, PAX AS guests, AMT_PAISE / 100 AS amount_inr FROM HOSPBK;</pre>
<p>Asking for the view, not the table, keeps card digits and notes out of our system entirely, and the questionnaire answer (lesson 9) gets shorter. Our connection is read-only. We tried a <code>DELETE</code> through it, and the database answered <code>attempt to write a readonly database</code>.</p>
<h4>Step 2: the nightly file and its manifest</h4>
<p>The export writes <code>bookings_20261214.csv</code> and next to it a <b>manifest</b>, a small file describing the data file:</p>
<pre class="snip">{"file": "bookings_20261214.csv", "rows": 195, "sha256": "…"}</pre>
<p>A <b>checksum</b> (here SHA-256) is a fingerprint of the file's bytes; if one byte changes or the file is cut short, it no longer matches. The manifest lets the loader prove it received the whole file the sender meant to send. Saturday's file was cut to two thirds in transit: it still parsed as CSV, and only the checksum and the row count caught it.</p>
<h4>Step 3: check, then load or quarantine</h4>
<p>For each day the loader runs five checks, then either loads the file or moves it with its manifest to a <code>quarantine</code> folder and alerts someone:</p>
<ul>
<li><b>Checksum</b> matches the manifest.</li>
<li><b>Schema</b>: the header is exactly the six agreed columns. This is the written contract with the ERP team (Stage 2, lesson 11), now enforced by code.</li>
<li><b>Row count</b> equals the manifest and is at least half the median of recent loaded days.</li>
<li><b>Null rate</b>: at most 1% of amounts empty.</li>
<li><b>Unique key</b>: no repeated booking reference.</li>
</ul>
<p>A load replaces the whole day: delete that date's rows and insert the file's rows inside one database transaction. Running the same day twice gives the same result. That property, <b>idempotent</b> loading, is what makes the backfill below safe.</p>`,
      deep: `<h4>Scheduling: what an orchestrator adds</h4>
<p>A cron line (<code>0 6 * * *</code>: every day at 06:00) is enough for one job. Once there are several dependent steps (wait for the file, check it, load it, rebuild a summary table, refresh the search index), teams use an <b>orchestrator</b> such as Apache Airflow or Dagster. You describe the steps as a <b>DAG</b> (directed acyclic graph: steps with arrows for "runs after", and no loops), and the orchestrator runs it on a schedule. It gives you four things a cron line does not:</p>
<ul>
<li><b>Retries per step</b> with a delay, for transient failures such as the SFTP server being briefly unreachable. Do not retry a failed data check: the file will fail again. Quarantine it and alert.</li>
<li><b>Sensors and deadlines</b>: wait for the file until 06:00, then alert "Tuesday's file has not arrived" instead of silently loading nothing.</li>
<li><b>Runs tied to a date</b>. Each run processes a named day (a <b>partition</b>), not "whatever is there now". That is what makes the next point possible.</li>
<li><b>Backfill</b>: re-running the pipeline for past dates. After the ERP team fixed its export, we re-ran Tuesday, Thursday and Saturday: 206, 197 and 205 rows loaded. We also re-ran Monday on purpose; it still had 195 rows afterwards, not 390, because each run replaces its day.</li>
</ul>
<p>Final state after the backfill, from the run: 1,425 rows in the warehouse, 1,425 in the ERP, 0 empty amounts. That count comparison is the same reconciliation idea as lesson 4, and it belongs at the end of every pipeline.</p>
<h4>"Quality degrades every Tuesday"</h4>
<p>This is a common interview prompt, and our Tuesday fault is one real cause: the ERP's weekly price batch runs on Monday night and was still writing when the export ran, so 33.5% of amounts were empty. Other causes with a weekly rhythm: a weekly job on the customer side competing for the database, a different person running a manual step, a timezone shift near midnight, or a weekly full refresh upstream. The method is the same as lesson 7: put the check results for every day in one table, look for the pattern (only Tuesdays, only after 06:00), then line them up with the customer's job schedule. The fix is usually a dependency ("export after the price batch finishes"), which an orchestrator can express directly.</p>
<h4>When data has to go back into the old system</h4>
<p>Writing into a legacy system is much riskier than reading. Never write into the ERP's own tables. Ask for a <b>staging table</b> or an import folder that the ERP's own import job validates and applies, so the vendor's business rules still run. Make every write idempotent with your own reference, keep a log of what was sent, and start with a human approving each batch.</p>
<h4>Checks worth adding as the pipeline grows</h4>
<p><b>Freshness</b> (the newest booking date is yesterday), <b>value ranges</b> (guests between 1 and 20), <b>referential checks</b> (every member number exists in the member table), and <b>distribution shifts</b> (a package that was 30% of bookings drops to 0%). Tools such as dbt tests or Great Expectations package these checks; the five plain-Python checks above are enough to start, and they are what the tools run underneath.</p>`,
      prod: `<ul>
<li><b>Write the file contract down</b> with the ERP team: file name pattern, delivery time, encoding, delimiter, header, timezone, manifest format, and who to call when it fails.</li>
<li><b>Keep every file you received</b>, loaded or quarantined, for an agreed period. When a number is questioned, you can show exactly what arrived.</li>
<li><b>Alert on quarantine and on missing files</b>, to a person who can act, with the failing check in the message.</li>
<li><b>Show freshness to users</b> ("bookings up to 19 Dec") so a delayed load is visible rather than silently stale.</li>
<li><b>Treat RPA as temporary</b>, with an owner and an end date.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "With no API, I first ask the vendor for an integration module, then a read-only view, then a scheduled file export with a manifest, and RPA only as a short bridge. The loader checks checksum, schema, row count, null rate and unique keys before loading, quarantines failures and alerts, and loads each day idempotently, so a backfill is just a re-run. In a test week, a loader without checks reported Tuesday's revenue as 2.23 million rupees instead of 3.45 million and silently loaded two thirds of Saturday; the checks caught all three bad days."</div>
<p><b>Next:</b> Stage 3 turns these skills into a portfolio: three end-to-end engagements you can show and talk through.</p>`,
      code: [
        { t: "legacy.py: the ERP stand-in, the nightly export with manifest, and the checking loader (the run above)", lang: "Python", src: String.raw`# legacy.py: Riverside's 15-year-old hospitality ERP has no API. We get a read-only view, a nightly CSV
# export with a manifest, and a scheduled loader that checks every file before loading it.
import csv, datetime as dt, hashlib, io, json, os, random, shutil, sqlite3, statistics, sys

ROOT = os.path.abspath("legacy")
ERP, DROP, QUAR, WH = [os.path.join(ROOT, p) for p in ("erp.db", "sftp_drop", "quarantine", "warehouse.db")]
for d in (DROP, QUAR):
    os.makedirs(d, exist_ok=True)
DAYS = [dt.date(2026, 12, 14) + dt.timedelta(days=i) for i in range(7)]     # Mon 14 .. Sun 20 Dec
CONTRACT = ["booking_ref", "booking_date", "member_no", "package", "guests", "amount_inr"]

# ---------- 1. the legacy ERP (we do not own it; cryptic names, many columns) ----------
def build_erp():
    rng = random.Random(3)
    con = sqlite3.connect(ERP)
    con.executescript("""
      CREATE TABLE HOSPBK (BK_NO TEXT PRIMARY KEY, BK_DT TEXT, CUST_NO INTEGER, PKG_CD TEXT, PAX INTEGER,
                           AMT_PAISE INTEGER, CARD_LAST4 TEXT, STAFF_NOTE TEXT, UPD_TS TEXT);
      -- what the ERP admin created for us: only the columns we need, renamed, amounts in rupees
      CREATE VIEW v_hospitality_bookings AS
        SELECT BK_NO AS booking_ref, BK_DT AS booking_date, CUST_NO AS member_no, PKG_CD AS package,
               PAX AS guests, AMT_PAISE / 100 AS amount_inr FROM HOSPBK;""")
    n = 0
    for day in DAYS:
        for _ in range(rng.randint(180, 230)):
            n += 1
            pkg = rng.choice(["BOX", "LOUNGE", "DINE"])
            pax = rng.randint(1, 8)
            con.execute("INSERT INTO HOSPBK VALUES (?,?,?,?,?,?,?,?,?)",
                        ("HB%06d" % n, day.isoformat(), rng.randint(1, 1050), pkg, pax,
                         pax * {"BOX": 650000, "LOUNGE": 240000, "DINE": 180000}[pkg], "%04d" % rng.randint(0, 9999),
                         "", day.isoformat() + "T21:00:00"))
    con.commit(); con.close()
    return n

# ---------- 2. the nightly export job (runs on the ERP side; writes CSV + manifest to the SFTP drop) ----------
def export(day, fault=None):
    con = sqlite3.connect("file:" + ERP + "?mode=ro", uri=True)          # read-only connection
    rows = con.execute("SELECT * FROM v_hospitality_bookings WHERE booking_date = ? ORDER BY booking_ref",
                       (day.isoformat(),)).fetchall()
    cols = [c[0] for c in con.execute("SELECT * FROM v_hospitality_bookings LIMIT 0").description]
    con.close()
    delim = ","
    if fault == "nulls":          # Tuesday: the weekly price batch was still running, 30% of amounts empty
        rng = random.Random(day.toordinal())
        rows = [r[:5] + (None,) if rng.random() < 0.30 else r for r in rows]
    if fault == "schema":         # Thursday: "upgraded" export job: semicolons and a renamed column
        delim = ";"
        cols = [c if c != "amount_inr" else "amt" for c in cols]
    buf = io.StringIO()
    w = csv.writer(buf, delimiter=delim, lineterminator="\n")
    w.writerow(cols); w.writerows(rows)
    data = buf.getvalue().encode()
    name = "bookings_%s.csv" % day.strftime("%Y%m%d")
    manifest = {"file": name, "rows": len(rows), "sha256": hashlib.sha256(data).hexdigest()}
    if fault == "truncated":      # Saturday: the transfer was cut off; the manifest describes the full file
        data = data[: len(data) * 2 // 3]
    open(os.path.join(DROP, name), "wb").write(data)
    json.dump(manifest, open(os.path.join(DROP, name + ".manifest.json"), "w"))
    return name

# ---------- 3. our scheduled loader: check, then load or quarantine ----------
def checks(day, history):
    name = "bookings_%s.csv" % day.strftime("%Y%m%d")
    path = os.path.join(DROP, name)
    if not os.path.exists(path):
        return name, None, [("file present", False, "no file by the deadline")]
    data = open(path, "rb").read()
    man = json.load(open(path + ".manifest.json"))
    result = []
    ok = hashlib.sha256(data).hexdigest() == man["sha256"]
    result.append(("checksum", ok, "matches manifest" if ok else "sha256 differs from manifest"))
    reader = csv.reader(io.StringIO(data.decode()))
    header = next(reader)
    ok = header == CONTRACT
    result.append(("schema", ok, "6 agreed columns" if ok else "header is " + repr(header)[:60]))
    rows = [r for r in reader if r]
    med = statistics.median(history) if history else None
    ok = len(rows) == man["rows"] and (med is None or len(rows) >= 0.5 * med)
    result.append(("row count", ok, "%d rows (manifest %d, recent median %s)" % (len(rows), man["rows"], med)))
    if header == CONTRACT:
        nulls = sum(1 for r in rows if r[5] == "") / max(1, len(rows))
        ok = nulls <= 0.01
        result.append(("null rate", ok, "amount_inr empty in %.1f%% of rows (limit 1%%)" % (100 * nulls)))
        dupes = len(rows) - len({r[0] for r in rows})
        result.append(("unique key", dupes == 0, "%d duplicate booking_ref" % dupes))
    return name, rows, result

def load(day, rows):
    """Idempotent: replace the whole day's partition inside one transaction."""
    con = sqlite3.connect(WH)
    con.execute("CREATE TABLE IF NOT EXISTS bookings (booking_ref TEXT PRIMARY KEY, booking_date TEXT, "
                "member_no INTEGER, package TEXT, guests INTEGER, amount_inr INTEGER)")
    with con:
        con.execute("DELETE FROM bookings WHERE booking_date = ?", (day.isoformat(),))
        con.executemany("INSERT INTO bookings VALUES (?,?,?,?,?,?)", rows)
    total = con.execute("SELECT COUNT(*) FROM bookings").fetchone()[0]
    con.close()
    return total

def run(day, history, log):
    name, rows, result = checks(day, history)
    failed = [c for c in result if not c[1]]
    if failed:
        for f in (name, name + ".manifest.json"):
            if os.path.exists(os.path.join(DROP, f)):
                shutil.move(os.path.join(DROP, f), os.path.join(QUAR, f))
        outcome = "QUARANTINED"
        total = None
    else:
        total = load(day, rows)
        history.append(len(rows))
        outcome = "loaded"
    log.append({"day": day.strftime("%a %d %b"), "file": name, "rows": len(rows) if rows is not None else 0,
                "failed": [(c[0], c[2]) for c in failed], "outcome": outcome, "warehouse_total": total})
    print("%-10s %-22s %4s rows  %-11s %s" % (log[-1]["day"], name, log[-1]["rows"], outcome,
          "; ".join(c[0] + ": " + c[2] for c in failed)))

if __name__ == "__main__":
    for p in (ERP, WH):
        if os.path.exists(p): os.remove(p)
    for d in (DROP, QUAR):
        for f in os.listdir(d): os.remove(os.path.join(d, f))
    print("ERP rows:", build_erp())
    # the read-only account really is read-only
    try:
        sqlite3.connect("file:" + ERP + "?mode=ro", uri=True).execute("DELETE FROM HOSPBK")
    except sqlite3.OperationalError as e:
        print("write attempt via read-only connection:", e)
    faults = {DAYS[1]: "nulls", DAYS[3]: "schema", DAYS[5]: "truncated"}
    out = {"week": [], "backfill": []}
    history = []
    print("\n-- nightly runs, Mon 14 to Sun 20 Dec --")
    for day in DAYS:
        export(day, faults.get(day))
        run(day, history, out["week"])
    print("\n-- the ERP team fixes the export; backfill the three quarantined days, and re-run Monday --")
    for day in [DAYS[1], DAYS[3], DAYS[5], DAYS[0]]:
        export(day)
        run(day, history, out["backfill"])
    con = sqlite3.connect(WH)
    per_day = con.execute("SELECT booking_date, COUNT(*), SUM(amount_inr IS NULL) FROM bookings GROUP BY 1 ORDER BY 1").fetchall()
    src = sqlite3.connect(ERP).execute("SELECT COUNT(*) FROM HOSPBK").fetchone()[0]
    print("\nwarehouse per day:", per_day)
    print("warehouse rows:", sum(r[1] for r in per_day), "  ERP rows:", src)
    print("quarantine folder:", sorted(os.listdir(QUAR)))
    out["per_day"], out["erp_rows"] = per_day, src
    json.dump(out, open("legacy.json", "w"), indent=1)` },
        { t: "legacy_naive.py: the same files through a loader with no checks", lang: "Python", src: String.raw`# legacy_naive.py: the same week of faulty files, loaded by a loader with no checks. Compare with the truth.
import csv, io, sqlite3, sys
sys.path.insert(0, ".")
import legacy as L

for f in __import__("os").listdir(L.DROP): __import__("os").remove(__import__("os").path.join(L.DROP, f))
faults = {L.DAYS[1]: "nulls", L.DAYS[3]: "schema", L.DAYS[5]: "truncated"}
erp = sqlite3.connect(L.ERP)
print("%-10s %-12s %-14s %s" % ("day", "true revenue", "naive loader", "what happened"))
for day in L.DAYS:
    name = L.export(day, faults.get(day))
    truth = erp.execute("SELECT SUM(amount_inr) FROM v_hospitality_bookings WHERE booking_date=?", (day.isoformat(),)).fetchone()[0]
    text = open(L.DROP + "/" + name).read()
    rows = list(csv.DictReader(io.StringIO(text)))
    try:
        naive = sum(int(r["amount_inr"]) for r in rows if r["amount_inr"])
        note = "%d rows loaded" % len(rows)
        if any(not r["amount_inr"] for r in rows):
            note += ", %d with empty amount (counted as 0)" % sum(1 for r in rows if not r["amount_inr"])
    except (KeyError, ValueError, TypeError) as e:
        naive, note = None, "crashed: %s: %s" % (type(e).__name__, str(e)[:40])
    print("%-10s %12s %14s  %s" % (day.strftime("%a %d"), "{:,}".format(truth), "{:,}".format(naive) if naive is not None else "-", note))` }
      ],
      quiz: [
        { q: "Saturday's file was cut to two thirds in transit but still parsed as valid CSV. Which checks caught it?", o: ["The schema check", "The checksum against the manifest, and the row count against the manifest", "The null-rate check", "Nothing; it was loaded"], a: 1, why: "The header was intact and the rows were well formed. Only the manifest, written by the sender, showed that 136 rows arrived of the 205 sent." },
        { q: "Why does each nightly load delete that day's rows and insert the file's rows in one transaction?", o: ["It is faster than inserting", "It makes the load idempotent, so re-running a day for a backfill replaces it instead of doubling it", "SQLite requires it", "To save disk space"], a: 1, why: "Re-running Monday left 195 rows, not 390. Idempotent loads turn a backfill into a simple re-run of past dates." },
        { q: "A step that loads a file fails its null-rate check. Should the orchestrator retry it automatically?", o: ["Yes, retry five times", "No: the same file will fail again; quarantine it and alert a person. Retries are for transient failures like a briefly unreachable server", "Yes, but with jitter", "Only at night"], a: 1, why: "A data problem does not fix itself on retry. Retrying hides it and delays the alert." },
        { q: "A customer's 15-year-old ERP has no API. What do you try first?", o: ["RPA scripts that click through its screens", "Ask the vendor about an integration module or newer API, then a read-only view, then a scheduled file export", "Direct writes into its tables", "Screen scraping its reports"], a: 1, why: "Cheaper and sturdier options usually exist. RPA breaks when screens change and is hard to audit, so it comes last and only as a bridge." },
        { q: "Why ask the ERP admin for a view rather than read access to the bookings table?", o: ["Views are faster", "The view exposes only the agreed columns, so card digits and staff notes never enter your system, and the columns are a stable contract", "Tables cannot be read remotely", "It avoids the need for a checksum"], a: 1, why: "Least data and a stable interface. The real table had 9 columns including CARD_LAST4; the view had the 6 we needed." }
      ]
    }
  ],
  examples: [
    { tag: "Sports tech", t: "Scouting assistant behind a club's single sign-on (illustrative)", b: `<p>A club wants analysts to use an AI scouting assistant without a new password. The FDE registers the app in the club's IdP, implements authorization code + PKCE with ID-token validation (lesson 1), and adds SCIM so a departing analyst's sessions and API keys stop working in the same request as the IdP's deactivation (lesson 2). The first week's blocker is not code: it is a redirect URI with a trailing slash, which the IdP rejects exactly, as our fake did.</p>` },
    { tag: "Ticketing", t: "Member sync that silently missed new members (illustrative)", b: `<p>An incremental sync asked for "updated since the checkpoint" against an API that stores time to the second. In our reproduction it missed 14 of 63 members written during a 20-second window, with no errors anywhere. Structured sync logs plus an ID reconciliation found the pattern in an afternoon; a two-second overlap with upserts fixed it, and the reconciliation stayed (lesson 7).</p>` },
    { tag: "SaaS integration", t: "Works in staging, fails at the customer (illustrative)", b: `<p>A connector that passed every test failed at a customer with CERTIFICATE_VERIFY_FAILED. openssl showed the server's certificate was issued by the customer's internal CA. Mounting their CA bundle fixed it; the next failure was a read timeout, because production pages took 2.4 s against a 2 s timeout copied from dev. Both fixes were configuration, and both went into the onboarding checklist (lesson 6).</p>` },
    { tag: "Regulated industry", t: "Air-gapped install for a customer with no internet (illustrative)", b: `<p>A lender's data centre allows no outbound internet. The FDE ships a bundle: a scratch-based image saved to a tar file, SHA-256 checksums, a Helm chart whose values schema rejects tags like 'latest' and unknown keys, and a NetworkPolicy allowing only DNS and the internal API range. The first install attempt fails nowhere near the cluster: a schema error on a typo in the customer's values file, caught in seconds (lesson 8).</p>` }
  ],
  checklist: [
    "Send signed webhooks to a local endpoint that goes down and then limits throughput; compare backoff with and without jitter, then replay the dead-letter queue",
    "Load a week of nightly CSV files with a manifest; quarantine a truncated file, a schema change and a null spike; backfill and reconcile counts",
    "Run an authorization code + PKCE login against a local fake IdP (or Keycloak); show the redirect URL, the code, the token response and a decoded ID token",
    "Make your ID-token check reject a tampered payload, alg none, wrong audience, wrong issuer, an expired token and a wrong nonce",
    "Build SCIM /Users create, filter and deactivate; prove a deactivated user's existing session and API key stop working",
    "Write an API behind a gateway that returns 400, 401, 403, 404, 409, 422, 429, 500, 502, 503 and 504, each from a real request",
    "Write a connector with cursor pagination, Retry-After handling and a checkpoint; kill it mid-run and show it resumes without re-reading",
    "Show offset pagination missing rows when data is deleted mid-sync, and cursor pagination not missing them",
    "Build a webhook receiver that verifies HMAC over timestamp and raw body, rejects replays and tampering, and dedupes event IDs",
    "Reproduce a private-CA TLS failure and a timeout difference between two environments; diagnose with a diag command, openssl and curl -w",
    "Reproduce a timing-dependent sync bug, find it with structured logs and reconciliation, and write a deterministic test with a fake clock",
    "Build an air-gap bundle (image tar, checksums), and a Helm chart with values.schema.json; run helm lint and helm template on a machine that has helm",
    "Scan your own logs for tokens and personal data, add redaction, and quote the result in a sample questionnaire answer",
    "Write one decision doc with measured numbers and a demo preflight for your project"
  ],
  project: { t: "An enterprise-ready integration starter kit, public on GitHub", b: `<p>Build the starter kit from lesson 13 for your own project: a fake IdP (OAuth + PKCE, OIDC) and SCIM endpoint, an API with documented status codes and Problem Details, a rate-limit-aware connector with checkpoints and reconciliation, a Go webhook receiver with HMAC, timestamp and dedupe, a diag command, a Helm chart with a values schema and NetworkPolicy, an air-gap bundle script, a log scanner and a demo preflight. Every piece has a test or a runnable demo, and the README shows real output from each.</p>
<p><b>Done when:</b> a stranger can clone it, run one command to start the mocks, and see each failure in this module reproduced and handled (wrong PKCE verifier, 429 with Retry-After, replayed webhook, private CA, same-second sync miss, schema-rejected values); there are no secrets in the repository; and you can give a 10-minute walkthrough of it to an engineer.</p>` },
  questions: [
    { q: "Explain the OAuth 2.0 authorization code flow with PKCE, and how OIDC adds to it.", l: "core", a: `<h4>What they are testing</h4><p>Whether you understand why the flow is shaped the way it is (front channel vs back channel, what PKCE protects), not just the order of the boxes; and whether you know which token goes where.</p>
<h4>Answer</h4><p>OAuth 2.0 lets an app get a limited, short-lived access token for an API without seeing the user's password. In the code flow, the app makes a random <code>code_verifier</code>, sends the browser to the IdP's authorize endpoint with only its SHA-256 hash (<code>code_challenge</code>), a <code>state</code> and the scopes. The user authenticates at the IdP, which redirects back with a one-time code. The app's server then posts the code plus the verifier to the token endpoint; the IdP hashes the verifier, compares it with the challenge and returns tokens.</p>
<p>Only the code crosses the browser, and redeeming it needs a secret that never did. In my local reproduction (Stage 2, lesson 1), a reused code got <code>invalid_grant: code already used</code> and a stolen code with a guessed verifier got <code>invalid_grant: PKCE verification failed</code>.</p>
<p>OIDC adds an <code>openid</code> scope and an ID token: a signed JWT saying who the user is. The app validates it: signature with the key from the JWKS by <code>kid</code>, a pinned algorithm, issuer, audience equal to its client ID, expiry with small leeway, and the nonce it sent. The access token goes to APIs, which check their own audience and scopes; in the reproduction the API rejected the ID token with "Audience doesn't match".</p>
<h4>Trade-offs</h4><p>Short access tokens limit damage but need refresh tokens, which must be rotated and revocable. Validating JWTs locally is fast but cannot see revocation before expiry; introspection can, at the cost of a call per request.</p>
<h4>Common mistakes</h4><ul><li>Sending ID tokens to APIs, or skipping the audience check.</li><li>Trusting the token header's algorithm (alg none).</li><li>Hard-coding one public key, then breaking on key rotation.</li><li>Thinking PKCE is only for mobile apps; current best practice (RFC 9700) recommends it for all clients.</li></ul>`, follow: ["What does state protect against? → Login CSRF (cross-site request forgery): an attacker's code being injected into your session. You compare it before redeeming the code.", "What changes for a nightly job with no user? → Client credentials: the app authenticates as itself, ideally with a certificate rather than a secret.", "How do you handle IdP key rotation? → Cache the JWKS and refetch once when a token has an unknown kid."] },
    { q: "A customer says 'we only support SAML' and also asks for automatic deprovisioning. What do you build?", l: "deep", a: `<h4>What they are testing</h4><p>Whether you separate login (SSO) from account lifecycle (provisioning), and know where SAML implementations go wrong.</p>
<h4>Answer</h4><p>Two pieces. <b>SAML SSO</b> as a Service Provider: publish SP metadata (entity ID, ACS URL, certificate), consume theirs, use a maintained SAML library, and validate every assertion: signature against the configured IdP certificate, that the signed element is the one you read (signature wrapping), audience, destination, time window with small skew, InResponseTo matching the AuthnRequest ID you sent, and assertion IDs not reused. Harden the XML parser against external entities.</p>
<p><b>SCIM 2.0</b> for deprovisioning: expose <code>/scim/v2/Users</code> and <code>/Groups</code> behind a bearer token they configure in their IdP. Return 201 on create, 409 with <code>scimType: uniqueness</code> on duplicates, support <code>filter=userName eq</code>, and on <code>active: false</code> revoke sessions and API keys at once. In my reproduction (Stage 2, lesson 2), one PATCH made the user's existing API key and session return 401 and new logins return 403.</p>
<p>Group membership from SCIM maps to roles, and in an AI app to which documents retrieval may return.</p>
<h4>Trade-offs</h4><p>Just-in-time provisioning from SAML attributes is less work and handles joiners, but leavers keep API keys and long sessions. SCIM PATCH details differ slightly between IdPs, so test with theirs.</p>
<h4>Common mistakes</h4><ul><li>Writing your own XML signature validation.</li><li>Deactivating the user but not revoking existing sessions and tokens.</li><li>Ignoring certificate rollover; accept two certificates during rotation.</li></ul>`, follow: ["What breaks most often with SAML? → Signing certificate rollover, clock skew, entity ID mismatch and attribute names.", "SCIM DELETE vs active=false? → Support both; many IdPs deactivate first, and you may need to keep the record for audit."] },
    { q: "When do you return 400 vs 422, 401 vs 403, and 409? What order do you check things in?", l: "backend", a: `<h4>What they are testing</h4><p>Whether your APIs let clients react automatically, and whether you know the security reason for the check order.</p>
<h4>Answer</h4><p>Order: authenticate → authorise → existence (scoped to the caller's tenant) → syntax → semantics → conflicts → work. In my reproduction (Stage 2, lesson 3) each produced its own code from a real request:</p>
<ul><li><b>401</b>: no or invalid token, with <code>WWW-Authenticate</code>. A fresh token may help.</li><li><b>403</b>: valid token, missing scope. A fresh token for the same identity will not help.</li><li><b>404</b>: unknown resource, and also another tenant's resource, so existence is not leaked.</li><li><b>400</b>: cannot parse (broken JSON).</li><li><b>422</b>: parsed, but invalid content (minute 190, unknown type), listing every field error.</li><li><b>409</b>: conflict with current state: an idempotency key reused with a different body, or a duplicate. Same key with the same body replays the stored 201 instead.</li></ul>
<p>Errors use Problem Details (RFC 9457) and carry a request ID; 429 carries <code>Retry-After</code>.</p>
<h4>Trade-offs</h4><p>Many APIs fold 422 into 400; that is acceptable if consistent and the body names the field. 404 for forbidden resources hides existence but makes debugging harder for legitimate users, so log the real reason server-side.</p>
<h4>Common mistakes</h4><ul><li>Validating the body before authenticating, which leaks information to anonymous callers.</li><li>401 for a permissions problem, sending clients into token-refresh loops.</li><li>Returning one error at a time.</li><li>Stack traces in 500 bodies.</li></ul>`, follow: ["When 412 instead of 409? → When the client sent If-Match with an ETag and the resource changed: optimistic locking.", "Who produces 502 vs 504? → A gateway: 502 when the upstream fails or refuses, 504 when it does not answer in time."] },
    { q: "Design a connector that syncs 2 million tickets from a customer's SaaS helpdesk into your RAG index and keeps it fresh.", l: "system design", a: `<h4>What they are testing</h4><p>Pagination, rate limits, resumability, incremental sync with deletes, and the back-pressure from indexing, with numbers.</p>
<h4>Answer</h4><p><b>Clarify:</b> rate limit, page size, whether the API has cursors, webhooks, a "deleted since" endpoint, and per-ticket permissions.</p>
<p><b>Backfill:</b> 2,000,000 tickets ÷ 100 per page = 20,000 requests. At an assumed 4 requests per second per key (the limit in my mock; ask for theirs), that is 20,000 ÷ 4 = 5,000 s, about 83 minutes, if nothing else shares the key. One shared limiter per key across workers, cursor pagination (offsets silently missed 5 rows when data was deleted mid-sync in my test), Retry-After honoured, upsert by ticket ID, checkpoint after each write so a crash resumes. In my reproduction a connector killed after page 6 resumed from <code>after_id 600</code> and re-read nothing (Stage 2, lesson 4).</p>
<p><b>Freshness:</b> webhooks for changes, verified with HMAC and deduped (lesson 5), plus an incremental "updated since" pass with an overlap window, because strictly-greater on second-precision timestamps missed rows written in the checkpoint second (lesson 7). <b>Deletes:</b> a delete event if offered, otherwise a nightly ID reconciliation.</p>
<p><b>Indexing:</b> a queue between fetching and embedding, so a slow embedder does not stall the connector; re-chunk only changed tickets; carry ticket permissions as metadata filters (AI Module 4, lessons 4 and 11).</p>
<h4>Trade-offs</h4><p>Overlap windows re-read rows (in my test 179 rows returned instead of 49) in exchange for correctness. Webhooks are fresh but lossy; reconciliation is correct but daily.</p>
<h4>Common mistakes</h4><ul><li>Offset pagination on a changing dataset.</li><li>Per-worker rate limiting.</li><li>Forgetting deletes, so the assistant cites closed or removed tickets.</li><li>No lag metric (age of the newest indexed ticket).</li></ul>`, follow: ["How do you know it's healthy? → Sync lag, 429 rate, rows per second, reconciliation differences, queue age.", "Customer changes permissions on a ticket? → Treat it as a change event and update the metadata filter; re-check on read for sensitive data."] },
    { q: "Write a webhook handler that is safe against forged requests, replays and duplicate deliveries.", l: "coding", a: `<h4>What they are testing</h4><p>HMAC verification done correctly (raw body, constant-time compare), replay protection, at-least-once delivery, and fast acknowledgement.</p>
<h4>Answer</h4><p>The sender signs <code>timestamp + "." + raw body</code> with HMAC-SHA256 and a shared secret, and sends <code>t=…,v1=…</code>. The handler: reads the raw body with a size limit; parses the header; rejects timestamps more than 5 minutes from now; recomputes the HMAC and compares in constant time; only then dedupes on the event ID; returns 2xx fast and queues the work.</p>
<p>The Go code below was run against six deliveries (Stage 2, lesson 5): valid → 200 accepted; same delivery retried → 200, ignored; a correctly signed request captured 15 minutes earlier → 401 "timestamp … is 15m0s away"; amount changed with the old signature → 401 signature mismatch; wrong secret → 401; no header → 401. Re-serialising the JSON before verifying changed the body from 104 to 114 bytes and the HMAC with it, which is why it verifies raw bytes.</p>
<p>Complexity is O(n) in body size. In production the <code>seen</code> map becomes a unique key in the database, written in the same transaction as the side effect.</p>
<h4>Trade-offs</h4><p>A wider timestamp window tolerates clock skew but widens the replay window (dedupe covers replays inside it). Answering 2xx for duplicates stops retries; answering 4xx would make the sender retry.</p>
<h4>Common mistakes</h4><ul><li>Verifying a parsed-and-re-encoded body.</li><li><code>==</code> instead of a constant-time compare.</li><li>Deduping before verifying, letting attackers fill the table.</li><li>Doing slow work before responding, causing timeouts and more duplicates.</li></ul>`, code: [{ t: "Go receiver (run in lesson 5)", lang: "Go", src: String.raw`// Webhook receiver for Riverside's ticketing events.
// Verifies an HMAC-SHA256 signature over "timestamp.rawbody", rejects old timestamps,
// and ignores duplicate deliveries of the same event id. Standard library only.
package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

const tolerance = 5 * time.Minute

var (
	secret = []byte(os.Getenv("WEBHOOK_SECRET")) // from a secret store, never in code
	mu     sync.Mutex
	seen   = map[string]bool{} // production: a table with a unique key on event id
)

func verify(header string, body []byte, now time.Time) error {
	var ts, sig string
	for _, part := range strings.Split(header, ",") {
		k, v, _ := strings.Cut(strings.TrimSpace(part), "=")
		switch k {
		case "t":
			ts = v
		case "v1":
			sig = v
		}
	}
	if ts == "" || sig == "" {
		return fmt.Errorf("missing t or v1 in signature header")
	}
	sec, err := strconv.ParseInt(ts, 10, 64)
	if err != nil {
		return fmt.Errorf("bad timestamp")
	}
	if d := now.Sub(time.Unix(sec, 0)); d > tolerance || d < -tolerance {
		return fmt.Errorf("timestamp %s is %s away from now (limit %s)", ts, d.Round(time.Second), tolerance)
	}
	mac := hmac.New(sha256.New, secret)
	mac.Write([]byte(ts + "."))
	mac.Write(body) // the RAW bytes, exactly as received
	want := hex.EncodeToString(mac.Sum(nil))
	if !hmac.Equal([]byte(want), []byte(sig)) { // constant-time comparison
		return fmt.Errorf("signature mismatch")
	}
	return nil
}

func handler(w http.ResponseWriter, r *http.Request) {
	body, err := io.ReadAll(io.LimitReader(r.Body, 1<<20))
	if err != nil {
		http.Error(w, "read error", http.StatusBadRequest)
		return
	}
	if err := verify(r.Header.Get("Webhook-Signature"), body, time.Now()); err != nil {
		log.Printf("REJECT id=%s reason=%q", r.Header.Get("Webhook-Id"), err)
		http.Error(w, err.Error(), http.StatusUnauthorized)
		return
	}
	id := r.Header.Get("Webhook-Id")
	mu.Lock()
	dup := seen[id]
	seen[id] = true
	mu.Unlock()
	if dup {
		log.Printf("DUPLICATE id=%s ignored", id)
		fmt.Fprintln(w, "{\"status\":\"duplicate ignored\"}") // 2xx, so the sender stops retrying
		return
	}
	log.Printf("ACCEPT id=%s bytes=%d", id, len(body))
	// Real code: put the event on a queue here and return; do the slow work in a worker.
	fmt.Fprintln(w, "{\"status\":\"accepted\"}")
}

func main() {
	if len(secret) == 0 {
		log.Fatal("WEBHOOK_SECRET not set")
	}
	addr := os.Getenv("ADDR")
	if addr == "" {
		addr = "127.0.0.1:18741"
	}
	http.HandleFunc("/webhooks/ticketing", handler)
	log.SetFlags(0)
	log.Fatal(http.ListenAndServe(addr, nil))
}` }, { t: "Test sender: six deliveries", lang: "Python", src: String.raw`"""Lesson 5: send real webhook deliveries to the Go receiver (webhook/main.go):
a valid one, a retried duplicate, a replay of an old captured request, a tampered body, no signature,
and show why you must verify the raw bytes rather than re-serialised JSON."""
import hashlib, hmac, json, os, subprocess, time
from common import call, save, HERE

SECRET = "whsec_demo_not_a_real_secret"
URL = "http://127.0.0.1:18741/webhooks/ticketing"


# [snip:sign]
def sign(body: bytes, ts: int, secret: str = SECRET) -> str:
    """What the sender (Riverside's ticketing platform) does for every delivery."""
    mac = hmac.new(secret.encode(), str(ts).encode() + b"." + body, hashlib.sha256).hexdigest()
    return "t=" + str(ts) + ",v1=" + mac
# [/snip]


def deliver(name, body, sig, event_id):
    h = {"Content-Type": "application/json", "Webhook-Id": event_id}
    if sig:
        h["Webhook-Signature"] = sig
    ex = call("POST", URL, h, body)
    ex["case"] = name
    return ex


def main():
    proc = subprocess.Popen([os.path.join(HERE, "webhook", "receiver")], env={"WEBHOOK_SECRET": SECRET},
                            stderr=subprocess.PIPE, text=True)
    time.sleep(0.5)
    body = json.dumps({"id": "evt_9001", "type": "ticket.purchased",
                       "data": {"order": "ORD-5521", "member_id": 42, "amount_inr": 2400}}, separators=(",", ":")).encode()
    now = int(time.time())
    old_ts = now - 900                                       # captured by an attacker 15 minutes ago
    old_body = body.replace(b"evt_9001", b"evt_8770").replace(b"ORD-5521", b"ORD-5390")
    cases = [
        deliver("valid delivery", body, sign(body, now), "evt_9001"),
        deliver("same delivery retried by the sender", body, sign(body, now), "evt_9001"),
        deliver("replay of a request captured 15 min ago", old_body, sign(old_body, old_ts), "evt_8770"),
        deliver("tampered: amount changed, signature kept", body.replace(b"2400", b"24"), sign(body, now), "evt_9002"),
        deliver("signed with the wrong secret", body, sign(body, now, "whsec_old_rotated_secret"), "evt_9003"),
        deliver("no signature header", body, None, "evt_9004"),
    ]
    time.sleep(0.2)
    proc.terminate()
    log = proc.stderr.read().strip().splitlines()
    # Why raw bytes: parse and re-serialise, then compute the HMAC again.
    reser = json.dumps(json.loads(body)).encode()            # default separators add spaces
    R = {"secret_hint": SECRET, "body": body.decode(), "ts": now, "sig": sign(body, now),
         "signed_string_prefix": (str(now) + "." + body.decode())[:60],
         "cases": cases, "receiver_log": log,
         "reser": {"raw": body.decode(), "reserialised": reser.decode(), "raw_len": len(body), "reser_len": len(reser),
                   "raw_mac": sign(body, now).split("v1=")[1][:16], "reser_mac": sign(reser, now).split("v1=")[1][:16]}}
    save("l5.json", R)
    for c in cases:
        print(c["status"], c["case"], c["resp_body"].strip())
    print("\n".join(log))
    print(R["reser"])


if __name__ == "__main__":
    main()` }], follow: ["How do you rotate the secret? → Accept both old and new signatures during a window, then drop the old.", "Events arrive out of order? → Process by version or updated_at, ignore older versions than the stored one."] },
    { q: "Your integration works in staging but fails in the customer's production. Walk me through debugging it.", l: "scenario", a: `<h4>What they are testing</h4><p>A calm, layered method instead of guessing, and the specific environment differences that cause this.</p>
<h4>Answer</h4><p>First the exact error, time, request ID, build and environment. Then I diff the two environments as data with a diag command: base URL, DNS answer, TCP connect time, TLS verify result and certificate issuer, proxy variables, timeouts, clock. Then I walk the layers with standard tools, stopping at the first that fails: DNS, TCP, TLS (<code>openssl s_client</code>), HTTP (<code>curl -v</code>, <code>curl -w</code> timings), application.</p>
<p>In a reproduction I built (Stage 2, lesson 6), the same connector got 300 members in 0.08 s in dev and in prod failed with <code>CERTIFICATE_VERIFY_FAILED: unable to get local issuer certificate</code>. The diag showed the issuer was "Riverside Internal Root CA"; openssl returned code 21 without the CA file and 0 with it. Fix: mount their CA bundle, not verify=False. The next run failed with a read timeout after 2.0 s; curl showed TLS done in 4 ms and first byte at 2.41 s, so prod's pages were slow and the 2 s timeout came from dev. With a 10 s timeout it fetched 300 members in 7.29 s. One change at a time, so each fix is attributable.</p>
<p>Other usual suspects: an egress proxy and <code>NO_PROXY</code>, split DNS, firewall drops (timeout, not refused), clock skew breaking JWTs or webhook timestamps, and missing environment variables silently using defaults.</p>
<h4>Trade-offs</h4><p>Raising a timeout fixes the symptom; if the slowness is unexpected, the real fix is on the server (an index, smaller pages). Debug access in a customer's network is limited, so the diag command must be safe to run and paste.</p>
<h4>Common mistakes</h4><ul><li>Disabling TLS verification "temporarily".</li><li>Changing several things at once.</li><li>Assuming staging equals production in data volume.</li><li>Not writing the finding into the onboarding checklist.</li></ul>`, follow: ["Connection refused vs timeout? → Refused: something answered, nothing listening. Timeout: nothing answered, usually a firewall.", "Python requests ignores your CA? → It uses its own bundle; set REQUESTS_CA_BUNDLE or pass verify=path."] },
    { q: "A client reports a bug you cannot reproduce. What do you do?", l: "scenario", a: `<h4>What they are testing</h4><p>Whether you can turn "sometimes" into evidence, keep the customer informed, and finish with a test rather than a guess.</p>
<h4>Answer</h4><p>Acknowledge the same day and ask for concrete examples: IDs, times, what they expected and saw. Add structured logs at the boundaries (one line per unit of work with a correlation ID) and a reconciliation that counts what is missing or wrong. Join each failing example with the logs until one hypothesis explains every example. Then make it deterministic and fix it with a test that fails before and passes after.</p>
<p>A real case from my reproduction (Stage 2, lesson 7): "some new members never appear, no errors". The unit test passed 50 of 50 every time because it never wrote while syncing. With logging and reconciliation, a 20-second run with concurrent writes missed 14 of 63 members. Every missing member had been written in the same second as a sync's checkpoint but after its read, and the next sync asked for <code>updated_at &gt;</code> that second. A fake clock reproduced it every time; a two-second overlap with upserts fixed it (0 missing), and the reconciliation stayed as a safety net. The already-missed records needed a backfill.</p>
<p>Sources of such bugs to check: timing, data shapes your tests lack, environment differences, scale, and state (flags, caches, permissions).</p>
<h4>Trade-offs</h4><p>Detailed logging finds bugs but costs money and can leak personal data; log IDs, and switch detailed logs on per customer for a limited time.</p>
<h4>Common mistakes</h4><ul><li>"Works on my machine."</li><li>Closing the ticket after adding logs.</li><li>Fixing new cases but not repairing the data already wrong.</li></ul>`, follow: ["The customer won't share data? → Ask for IDs and timestamps only, or a diag bundle they can review before sending."] },
    { q: "The customer's data can't leave their network, and part of it is fully air-gapped. How do you deploy?", l: "scenario", a: `<h4>What they are testing</h4><p>Knowledge of deployment models and the practical details that break offline installs.</p>
<h4>Answer</h4><p>For the connected part of their network, run the services in their environment (their VPC or data centre) with private connectivity only, for example AWS PrivateLink from their VPC, with Terraform that reuses their VPC and subnets rather than creating networks. For the air-gapped part, ship a bundle carried in through their approved transfer process.</p>
<p>The bundle: images built from minimal bases, saved with <code>docker save</code>, checksummed, with an SBOM and signatures; a Helm chart whose values file retargets every image at their internal registry and pins digests; a values schema that rejects bad overrides; a NetworkPolicy that allows only the egress needed. In my run (Stage 2, lesson 8) the bundle was a 4.9 MB tar; after deleting the image, the checksum verified, <code>docker load</code> restored it and the container answered a smoke test. The schema caught three mistakes in an override file (unknown key <code>replicas</code>, tag <code>latest</code> instead of a digest, an http URL). I did not have helm or terraform on that machine, so those were not run; a real delivery runs <code>helm lint</code>, <code>helm template</code> and <code>terraform plan</code>.</p>
<p>Remove anything that downloads at runtime: model weights, licence checks, telemetry. Use their CA and their time servers. For support, the product writes a diag bundle they can review and send out.</p>
<h4>Trade-offs</h4><p>Air-gapped means slower updates and harder support; agree a release cadence and a support process up front. Self-hosting models offline needs their hardware (AI Module 7, lessons 8–9).</p>
<h4>Common mistakes</h4><ul><li>One forgotten image from a public registry.</li><li>Tags instead of digests.</li><li>Testing the bundle only on a connected machine.</li></ul>`, follow: ["How do you test the bundle? → Install it on a machine with networking disabled, from the tar alone.", "How do updates work? → Versioned bundles with release notes, upgrade and rollback steps, and the same checks."] },
    { q: "A security questionnaire asks: 'Is our data used to train models? Where are prompts stored and for how long?' How do you answer?", l: "security", a: `<h4>What they are testing</h4><p>Accuracy and specificity under commercial pressure, and whether you know where prompts actually end up.</p>
<h4>Answer</h4><p>Two halves for training. What <b>we</b> do: we do not train or fine-tune on customer data, stated in the contract (if that is true). What the <b>model provider</b> does: answered from the provider's current data-use terms for our account type, cited, not paraphrased from memory. If the model is self-hosted in their network, no data leaves.</p>
<p>For storage, list every place a prompt can land, each with a location and duration: our request logs, traces, evaluation datasets, caches, and the provider's own retention. People forget traces and caches. Then back it with evidence. In my reproduction (Stage 2, lesson 9), a scan of our own connector's logs with debug output on found 1 bearer token, 2 email addresses, 1 api key header; after disabling debug output and adding a redaction filter it found 0, and that scan now runs in CI. That result is what the answer cites.</p>
<h4>Trade-offs</h4><p>Shorter retention reduces risk but limits debugging and evaluation; offer redacted traces with a short window, and per-customer settings.</p>
<h4>Common mistakes</h4><ul><li>"No" without checking the provider's terms.</li><li>Forgetting caches, traces and eval sets.</li><li>Promising roadmap features.</li><li>Letting sales answer alone.</li></ul>`, follow: ["They ask for deletion on request? → Include embeddings and caches, and state when backups age out."] },
    { q: "Three production issues hit at once: an outage for one customer, wrong data in another's exports, and an exec complaining about slowness. What do you do?", l: "scenario", a: `<h4>What they are testing</h4><p>Prioritising by impact rather than volume, parallel mitigation, and communication.</p>
<h4>Answer</h4><p>Five minutes to list all three in one place. Rank by harm: security and data integrity, then users affected and severity, then workaround, then whether it is getting worse. The outage is SEV1 (all users, no workaround): mitigate now. The wrong data is SEV2 but spreading: contain it in parallel by pausing that customer's exports, and tell them proactively. The executive's slowness is SEV3: reply within minutes with what you know and when they will hear next.</p>
<p>Get a second person for the SEV1 and name an incident commander, who coordinates rather than debugs. Send the first update within 15 minutes: impact in users' words, current understanding, action, next update time. Keep the schedule even with no news.</p>
<p>Lesson 10 of Stage 2 works this through with bugs reproduced earlier in the module: a login outage from an IdP key rotation (mitigation: refetch the JWKS), a sync missing new members (contain: pause exports; fix: overlap cursor and backfill), and a 2.4 s stats page (ticket it with a plan). Then a blameless postmortem for the first two.</p>
<h4>Trade-offs</h4><p>Containment (pausing exports) creates its own impact; say so to the customer. Working issues in parallel needs people; alone, you sequence and say so.</p>
<h4>Common mistakes</h4><ul><li>Prioritising the loudest voice.</li><li>Leaving the silent data issue for last.</li><li>Going quiet while fixing.</li><li>Not checking for one shared cause (a deploy or certificate expiry at the same time).</li></ul>`, follow: ["What goes in the postmortem? → Timeline, impact, root cause, what went well, action items with owners; blameless.", "When do you page someone? → As your runbook says, decided in advance: for example SEV1 immediately."] },
    { q: "Tell me about a demo or presentation that went wrong. What did you do?", l: "behavioral", a: `<h4>What they are testing</h4><p>Composure, honesty and learning, told as a structured story (situation, task, action, result).</p>
<h4>Answer</h4><p>Pick a real story. A strong one has: what you prepared; what broke and why; what you did in the moment (one-sentence explanation, switch to a backup, carry on); the follow-up (cause and fix sent within a day); and what you changed afterwards.</p>
<p>A structure you can adapt: "Before a demo to a club's head of scouting, I had a live stats panel depending on a service I didn't own. It timed out in the dry run, so I added a preflight that checks every dependency on the demo path with a time budget. The next time, the preflight caught that service returning a gateway timeout 30 minutes before the meeting. I switched that panel to recorded data and said so at the start. The demo went fine, and the preflight became part of every demo after." (Stage 2, lesson 12 shows such a preflight and its real output.)</p>
<p>If your story is a failure with no rescue, own it: what you would do differently and what you now do every time.</p>
<h4>Common mistakes</h4><ul><li>Blaming others or the customer's network.</li><li>A story with no change in your behaviour afterwards.</li><li>Inventing a story; interviewers ask follow-ups that expose it.</li></ul>`, follow: ["What if you can't answer a question in a demo? → Say so, write it down, answer everything in one follow-up email by a stated date."] },
    { q: "The customer's engineering team is resistant to your integration. How do you win them over?", l: "behavioral", a: `<h4>What they are testing</h4><p>Empathy for the other team's constraints, and concrete tactics rather than "communicate more".</p>
<h4>Answer</h4><p>First understand why: usually they fear being on call for your system, a security risk, a roadmap they did not plan, or a previous vendor who broke production. Each has a concrete answer: show how it fails safely (rate limits respected, kill switch, who gets paged) and offer to carry the pager during the pilot; bring the data-flow inventory and security answers before they ask; tie the ask to a goal their manager already has and ask for the smallest version; start read-only in their sandbox with a written rollback plan.</p>
<p>Then make every ask small and exact (the precise redirect URI, the curl command that reproduces the issue), and make the integration a tested contract. In my practice run (Stage 2, lesson 11), five of their sample records against our schema produced three failures with three causes, settled in one meeting with an owner per row. Deliver on small promises, credit their engineers to their manager, and escalate only after making the ask easy and asking what blocks them, framed as a shared risk to the go-live date.</p>
<h4>Common mistakes</h4><ul><li>Escalating first.</li><li>Vague asks ("please set up SSO").</li><li>Surprising them in front of their bosses.</li></ul>`, follow: ["They still say no? → Find the smallest version they can say yes to, and document the risk of the delay with your sponsor."] },
    { q: "How do you decide between building a custom solution for one customer and pushing for a product change?", l: "scenario", a: `<h4>What they are testing</h4><p>Product judgement: whether you see patterns across customers and think about who maintains what after you leave.</p>
<h4>Answer</h4><p>Three questions. How many customers need it: one, or a pattern across several? Is it configuration or code? Who maintains it after the engagement? A small, owned, documented custom piece for one customer is fine, ideally as configuration of something general. When the same request appears at a third customer, it is a product signal: I write a decision doc for the product team with the need, the customers as evidence, options, effort and the cost of continuing custom builds.</p>
<p>The decision doc format from Stage 2, lesson 13 applies: need with a number, options, criteria, evidence with arithmetic, recommendation, risks, reversibility, owner. Custom code also goes into the starter kit only if it is configuration-driven and free of customer data and secrets, and only if the contract allows reuse.</p>
<h4>Trade-offs</h4><p>Custom work wins the deal now and costs maintenance forever; product changes help everyone but take longer. Often the answer is a custom bridge now, with a dated plan to replace it with the product feature.</p>
<h4>Common mistakes</h4><ul><li>Building the same thing three times.</li><li>Promising a product change you don't control.</li><li>Custom code nobody owns after you leave.</li></ul>`, follow: ["The product team says no? → Keep the custom piece small and owned, and log each new request as evidence."] },
    { q: "\"Our data can't leave our cloud.\" How do you deploy the LLM part of the system?", l: "system design", a: `<h4>What they are testing</h4><p>Whether you know the default 2026 answer (the model inside the customer's own cloud account) before reaching for self-hosting, and whether you can name what must be configured and proved.</p>
<h4>Answer</h4><p><b>1. Clarify the rule.</b> Which cloud and region? Is it "processed only in the EU", "stored only in our account", "no retention at all", or "no third party ever"? Each leads somewhere different.</p>
<p><b>2. Default: the model through their cloud's AI platform.</b> Amazon Bedrock, Microsoft Foundry or Google's Gemini Enterprise Agent Platform (Vertex AI until April 2026), in their account and region, billed to them, under their existing cloud agreement.</p>
<p><b>3. Configure and prove four things.</b> Private networking (a Bedrock VPC endpoint, a Foundry private endpoint with public access off, Google Private Service Connect plus a VPC Service Controls perimeter). Processing location (Bedrock geographic not global inference profiles; Foundry Standard or Data Zone, not Global deployments). Retention (Bedrock retention mode <code>none</code>, checking which models require retention; Foundry abuse-monitoring storage; Google's 24-hour caching turned off and grounding features that keep logs avoided). Identity (workload identity, permissions for named models, no static keys). Put them in a preflight check: in Stage 2, lesson 8 it refused 3 of 6 sample routes, two of them global-capacity defaults.</p>
<p><b>4. Self-host only when needed.</b> Air-gapped networks, no approved managed AI service, or steady high volume: an open-weight model on a serving engine in their VPC (AI Module 7, lessons 6 and 8).</p>
<p><b>5. Rerun the eval</b> on the exact model id in their cloud before switching; versions and features differ from the provider's own API.</p>
<h4>Common mistakes</h4><ul><li>Jumping straight to "we'll self-host Llama on GPUs".</li><li>Assuming a region setting controls processing location (global profiles and Global deployments do not).</li><li>Saying "zero retention" without checking each model's retention requirement and the platform's caching.</li><li>Shipping a static API key into their account.</li></ul>`, follow: ["What if they also want the vector database and logs inside? → Same placement: the vector store, traces and prompt logs live in their account; scrub or switch off prompt logging in your own tooling.", "When would you still push for self-hosting? → Air-gapped sites, models the platform doesn't offer, or utilisation high enough that owned GPUs beat per-token prices (AI Module 7, lesson 8)."] },

    { q: "Design the webhook delivery from your system to a customer whose endpoint often goes offline.", l: "system design", a: `<h4>What they are testing</h4><p>Whether you know the sender's side of at-least-once delivery: retries that do not overload a recovering endpoint, duplicates the receiver can recognise, and nothing lost during long outages.</p>
<h4>Answer</h4><p><b>1. Never lose the event.</b> Write it to an outbox table in the same transaction as the business change; a sender process reads the outbox (Core 4, lesson 10).</p>
<p><b>2. Sign and identify.</b> HMAC over timestamp and raw body, re-signed per attempt; the same event ID on every attempt so the receiver can dedupe.</p>
<p><b>3. Retry with exponential backoff and full jitter</b>, only on timeouts, 429 and 5xx; dead-letter 4xx immediately. In a test with an endpoint down for 2 s and then limited to 20 requests per 100 ms, backoff without jitter delivered 58 of 100 events (42 dead-lettered, 180 overload rejections); with full jitter, 99 of 100 and no overload rejections.</p>
<p><b>4. Retry for longer than outages last</b> (hours to days), then a dead-letter queue with an alert and a replay tool. Replaying after recovery delivered every dead-lettered event, and the endpoint ended with exactly 100 unique events.</p>
<p><b>5. Per-customer isolation and visibility.</b> A queue or concurrency limit per customer so one dead endpoint does not slow everyone; dashboards for attempts, DLQ size and the oldest undelivered event; a status page or email to the customer when their endpoint has been failing for an hour.</p>
<h4>Trade-offs</h4><p>Longer retry windows mean later delivery of stale events; include the event time so the receiver can order or drop them. Ordering per entity needs one in-flight event per key, which lowers throughput.</p>
<h4>Common mistakes</h4><ul><li>Retrying without jitter, so retries arrive in synchronised waves.</li><li>A new event ID per attempt, which turns retries into duplicates.</li><li>Retrying 400 and 401 forever.</li><li>Queuing the event after the commit, so a crash loses it.</li></ul>`, follow: ["The customer wants ordering per booking. → Partition by booking ID and allow one in-flight event per key; later events wait behind a failing one.", "How long do you retry? → Longer than the outages you expect (hours to days), published so the customer can plan, then DLQ plus replay."] },
    { q: "The customer runs a 15-year-old on-prem ERP with no API, and IT won't give you database credentials. How do you integrate?", l: "scenario", a: `<h4>What they are testing</h4><p>A decision order for legacy systems, respect for the customer's control, and data safety.</p>
<h4>Answer</h4><p><b>1. Ask what exists.</b> A vendor integration module, a reporting API, a newer version. Ask the ERP vendor, not only IT.</p>
<p><b>2. Offer options that keep IT in control.</b> If database access is refused, propose a scheduled file export that their side runs, to an SFTP folder or bucket they own, with a manifest (row count and checksum). They decide what leaves; we never touch their system.</p>
<p><b>3. Check before loading.</b> Checksum, agreed header, row count, null rate, unique key; quarantine and alert on failure; load each day idempotently so a backfill is a re-run. In a test week this caught a 33.5% null spike, a delimiter change and a truncated transfer, where a loader without checks under-reported revenue on two days and crashed on the third.</p>
<p><b>4. Writes back</b> only through a staging table or import folder their ERP validates, idempotent, with human approval at first.</p>
<p><b>5. RPA</b> only as a short bridge with an end date.</p>
<h4>Trade-offs</h4><p>Files are a day old; if they need fresher data, a read-only view or change data capture is the next conversation, with evidence of the value.</p>
<h4>Common mistakes</h4><ul><li>Going straight to RPA.</li><li>Loading files without a manifest or checks.</li><li>Asking for the whole table instead of the columns you need.</li><li>Pushing IT for credentials instead of offering an option they control.</li></ul>`, follow: ["Their file format changes without notice. → The schema check quarantines it; the written file contract names who to call; keep the bad file for the conversation.", "How do you prove nothing was lost? → Reconcile row counts per day against the source; in the test week both sides ended at 1,425 rows."] },
    { q: "A customer's data pipeline produces worse results every Tuesday. How do you investigate?", l: "scenario", a: `<h4>What they are testing</h4><p>Methodical debugging of a time-based pattern, and whether you add checks rather than fixing one symptom.</p>
<h4>Answer</h4><p><b>1. Measure each load.</b> If the pipeline has no data checks, add them first: row count, null rate per key column, schema, freshness. Put the results for every day in one table.</p>
<p><b>2. Find the shape.</b> Only Tuesdays? Every Tuesday or some? Which column? In our worked case, Tuesday's file had 33.5% empty amounts against a limit of 1%.</p>
<p><b>3. Line it up with schedules.</b> Customer jobs that run weekly: a price batch, a backup, a full refresh, a manual step by a different person, a timezone boundary. In the worked case the export ran while Monday night's price batch was still writing.</p>
<p><b>4. Fix the dependency</b> (export after the batch finishes, or an orchestrator sensor that waits for it), keep the check as a gate that quarantines bad loads, and backfill the bad Tuesdays.</p>
<h4>Trade-offs</h4><p>A strict gate delays data on bad days; agree with the customer whether late and correct beats on time and wrong. Usually it does for finance numbers.</p>
<h4>Common mistakes</h4><ul><li>Patching the model or the report instead of the input.</li><li>Fixing one Tuesday by hand without a check that catches the next.</li><li>Retrying the failed load automatically.</li></ul>`, follow: ["What if the pattern is a gradual drift, not a weekday? → Compare distributions over time (category shares, value ranges) and alert on shifts."] },
    { q: "A security reviewer asks: \"Does your service need long-lived keys in our cloud? Can we hold the encryption key?\" Answer both.", l: "security", a: `<h4>What they are testing</h4><p>Whether you know workload identity and envelope encryption well enough to say yes to customer control and explain the cost.</p>
<h4>Answer</h4><p><b>Keys: no long-lived credentials.</b> Inside their cloud the service uses a workload identity: an IAM role (IRSA or EKS Pod Identity on Kubernetes), a Google service account via Workload Identity Federation for GKE, or an Azure managed identity. Credentials are short-lived and rotated by the platform. From our account into theirs: a cross-account role they create, trusting our account and requiring a per-customer external ID, which they can delete at any time.</p>
<p><b>Encryption key: yes, with envelope encryption.</b> Each object is encrypted with its own data key; the data key is wrapped by their master key in their KMS, which never leaves it. In a local run, two documents (408 KB) were protected by two 48-byte wrapped keys; moving to a new master key re-wrapped 96 bytes and re-encrypted nothing; disabling the key made every read fail immediately; and every use appeared in their audit log with the caller.</p>
<h4>Trade-offs</h4><p>Revocation is an outage by design. Every read depends on their KMS availability and latency, so cache unwrapped data keys briefly in memory. Embeddings, caches and indexes need the same protection.</p>
<h4>Common mistakes</h4><ul><li>Encrypting documents but not the embeddings or caches derived from them.</li><li>Static access keys in a Helm values file.</li><li>Cross-account roles without an external ID.</li></ul>`, follow: ["What happens to backups when they revoke? → They are encrypted under the same keys, so they become unreadable too; say so in the contract's exit terms.", "Does key rotation require re-encrypting data? → Not with automatic KMS rotation, which keeps old key material; you re-wrap data keys when moving to a different key."] },
    { q: "You run one AI service for 40 customers with different SLAs. How do you monitor it so each customer's SLA is protected?", l: "system design", a: `<h4>What they are testing</h4><p>Whether you know that averages hide small customers, and whether you connect monitoring to contracts, isolation and alerting rather than just "add a dashboard".</p>
<h4>Answer</h4><p>Tag every request, log line, trace and metric with a tenant ID. Store each customer's targets (success rate, p95 latency, support hours) in per-tenant configuration. Compute the SLO per tenant over its own window and alert per tenant; the global dashboard is for capacity, not for SLAs.</p>
<p>In a reproduction I did (Stage 2, lesson 10), one hour of traffic for four tenants showed a global 0.35% error rate and p95 559 ms, inside a 0.5% / 800 ms target. The smallest tenant, 3.5% of traffic, had 4.31% errors and p95 1,067 ms against a 0.1% / 600 ms contract. Its 62 errors were 44% of all errors and still invisible in the average.</p>
<p>Then isolation so tenants cannot hurt each other: per-tenant rate limits and queue shares against noisy neighbours, tenant-scoped queries, and separate keys or deployments for customers who require them. Severity follows the customer's contract.</p>
<h4>Trade-offs</h4><p>Per-tenant metrics multiply cardinality: 40 tenants is fine, 40,000 needs sampling or top-N plus a long tail bucket. Small tenants have noisy rates, so use longer windows or a minimum request count before paging. Separate deployments isolate best but cost the most to run and upgrade.</p>
<h4>Common mistakes</h4><ul><li>One global error rate and one alert.</li><li>Hard-coding SLA targets instead of reading the contract's values from config.</li><li>Paging on 1 error in 3 requests for a tiny tenant.</li></ul>`, follow: ["One tenant's batch job slows everyone. What do you do? → Per-tenant rate limits and a fair-share queue; move their batch to a separate worker pool.", "How do you show a customer their SLA? → A per-tenant status page or monthly report computed from the same tenant-tagged metrics."] }
  ],
  resources: [
    { t: "RFC 7636: Proof Key for Code Exchange (PKCE)", n: "The short spec behind code_verifier and code_challenge.", u: "https://datatracker.ietf.org/doc/html/rfc7636" },
    { t: "RFC 9700: OAuth 2.0 Security Best Current Practice", n: "Why PKCE for every client; implicit SHOULD NOT and password grant MUST NOT be used.", u: "https://datatracker.ietf.org/doc/html/rfc9700" },
    { t: "OpenID Connect Core 1.0", n: "ID token claims and the validation rules used in lesson 1.", u: "https://openid.net/specs/openid-connect-core-1_0.html" },
    { t: "RFC 7644: SCIM Protocol", n: "Endpoints, filtering, PATCH and errors for provisioning.", u: "https://datatracker.ietf.org/doc/html/rfc7644" },
    { t: "OWASP SAML Security Cheat Sheet", n: "Validation checklist including signature wrapping and XXE.", u: "https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html" },
    { t: "RFC 9110: HTTP Semantics", n: "The current definitions of methods and status codes.", u: "https://www.rfc-editor.org/rfc/rfc9110" },
    { t: "RFC 9457: Problem Details for HTTP APIs", n: "The error body format used in lesson 3.", u: "https://datatracker.ietf.org/doc/html/rfc9457" },
    { t: "MDN: HTTP response status codes", n: "Readable reference for every status code.", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status" },
    { t: "Microsoft Graph delta query", n: "A real server-issued change cursor, the better fix discussed in lesson 7.", u: "https://learn.microsoft.com/graph/delta-query-overview" },
    { t: "Helm documentation: charts and values schema", n: "Charts, values and schema validation as used in lesson 8.", u: "https://helm.sh/docs/" },
    { t: "Terraform documentation", n: "Modules, state and providers for customer-cloud installs.", u: "https://developer.hashicorp.com/terraform/docs" },
    { t: "Google SRE Book: Managing Incidents", n: "Incident roles and communication, the basis of lesson 10.", u: "https://sre.google/sre-book/managing-incidents/" },
    { t: "Amazon Bedrock: data retention", n: "Per-Region retention modes (none = zero retention), models that require retention, and the SCP that enforces it.", u: "https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html" },
    { t: "Amazon Bedrock: interface VPC endpoints (AWS PrivateLink)", n: "Private connectivity from a VPC to Bedrock.", u: "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html" },
    { t: "Amazon Bedrock: geographic cross-Region inference", n: "How geographic inference profiles keep processing inside a geography, unlike global profiles.", u: "https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html" },
    { t: "Microsoft Foundry: data, privacy and security for models sold by Azure", n: "No training on prompts, processing location for Global and Data Zone deployments, abuse monitoring and its January 2027 change.", u: "https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy" },
    { t: "Microsoft Foundry: deployment types", n: "Standard, Data Zone and Global deployments and which to pick for a residency requirement.", u: "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types" },
    { t: "Google Cloud: Gemini Enterprise Agent Platform and zero data retention", n: "Default 24-hour caching and how to disable it, features that keep data, partner-model logging.", u: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/zero-data-retention" },
    { t: "Google Cloud blog: Introducing Gemini Enterprise Agent Platform", n: "The April 2026 announcement: the platform formerly called Vertex AI.", u: "https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform" },

    { t: "AWS Builders' Library: Timeouts, retries and backoff with jitter", n: "Why retries without jitter arrive in waves, and how full jitter spreads them (lesson 5).", u: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/" },
    { t: "MDN: Using server-sent events", n: "The text/event-stream format and EventSource used by the sidebar in lesson 12.", u: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events" },
    { t: "Model Context Protocol specification", n: "Tools, transports and authorization for the MCP server in lesson 13.", u: "https://modelcontextprotocol.io/specification" },
    { t: "AWS KMS: envelope encryption and key concepts", n: "Data keys, wrapping, GenerateDataKey and rotation (lesson 9).", u: "https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html" },
    { t: "AWS IAM: access to resources owned by third parties (external ID)", n: "The confused deputy problem and the sts:ExternalId condition (lesson 9).", u: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html" },
    { t: "US HHS: business associate contracts", n: "When a vendor is a business associate and what the BAA must contain.", u: "https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html" },
    { t: "US HHS: guidance on HIPAA and cloud computing", n: "A cloud provider storing encrypted PHI is still a business associate.", u: "https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html" },
    { t: "European Commission: AI Act", n: "Risk tiers, roles and the application timeline of Regulation (EU) 2024/1689.", u: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" },
    { t: "Gibson Dunn: EU AI Act omnibus agreement", n: "The 2026 change: high-risk obligations moved to 2 December 2027 (listed uses) and 2 August 2028 (regulated products).", u: "https://www.gibsondunn.com/eu-ai-act-omnibus-agreement" },
    { t: "ISO/IEC 42001:2023 AI management systems", n: "The certifiable standard for governing how AI is built and run.", u: "https://www.iso.org/standard/81230.html" },
    { t: "Anthropic: API and data retention", n: "Zero data retention arrangements, HIPAA readiness with a BAA, and which features each covers.", u: "https://platform.claude.com/docs/en/manage-claude/api-and-data-retention" },
    { t: "Apache Airflow: DAG runs, catchup and backfill", n: "Date-partitioned runs and re-running past dates (lesson 14).", u: "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html" },
    { t: "Python ssl module: SSLContext, CERT_REQUIRED, load_cert_chain", n: "The API used in lesson 6's mutual TLS reproduction, server and client side.", u: "https://docs.python.org/3/library/ssl.html" },
    { t: "RFC 8446: TLS 1.3 (CertificateRequest, section 4.3.2; alerts, section 6.2)", n: "How a server asks for a client certificate, and the certificate_required and unknown_ca alerts.", u: "https://datatracker.ietf.org/doc/html/rfc8446#section-4.3.2" },
    { t: "Google SRE Workbook: Implementing SLOs", n: "SLIs, SLOs and error budgets; the basis of lesson 10's per-tenant SLO section.", u: "https://sre.google/workbook/implementing-slos/" }
  ]
});
