# Firebase App Check + rate limiting — Stage 456

Owner condition: do it correctly and verify afterwards, or do not do it.
Enforcement must never be flipped before real-student tokens are proven.

## Status in Build 513

- Client wiring is in `js/auth.js`: App Check initializes before Auth /
  Firestore use with `ReCaptchaEnterpriseProvider`.
- Registered in Firebase with reCAPTCHA Fraud Defense; the public site
  key is in `js/auth-config.js`. Authentication enforcement is ON
  (13/13 verified, checked 2027-01-02). Firestore stays monitoring-only
  until old-client unverified requests leave the measurement window;
  enforcing it now could reject a legitimate student's progress save.
- CSP already allows the reCAPTCHA and App Check hosts.
- Rate limiting is in `firestore.rules` (server-timestamp stamps):
  progress write 1 per 5s per account (client retries after 6s),
  public-profile write 1 per 2s (client retries once), verification
  request 1 per 60s via the `mf_rate/{uid}` batch stamp, pending
  request refresh 1 per 10s. Size/field caps were already in place.

## Console steps (parent agent, project mf-french)

1. Done: registered for reCAPTCHA Fraud Defense (free Spark, no card) with domains
   `mafrench-online.pages.dev` and `mf-french.pages.dev`.
   You get a public site key and a private secret key.
2. Done in Firebase Console → Security → App Check. Secret stays in
   Console only, never in code or chat.
3. Done in Build 456: public site key in `js/auth-config.js`,
   published and confirmed live.
4. Monitor first: sign in on the live site, save progress, then check
   App Check → APIs metrics for verified vs unverified Firestore and
   Authentication requests over several days / real usage.
5. Only when verified requests dominate and a real sign-in + save +
   second-device sync pass: enforce Cloud Firestore first, re-test,
   then Authentication if offered. If anything breaks, unenforce
   immediately — that is the rollback.
6. Publish `firestore.rules` from this repo in Firebase Console →
   Firestore → Rules after Build 456 is live, and verify the new
   version date. Old Build 454 clients may pause sync/profile writes
   until their phone auto-updates; local progress stays safe.

## Honest limits

- App Check raises abuse cost; a real browser can still pass reCAPTCHA Fraud Defense.
- Rate limits are per account/document. Reads are not rate-limited by
  rules; App Check enforcement is the read-abuse layer.
- The free Spark quota can still be exhausted by a large attack;
  accounts/data are not lost and lessons keep working offline/local.
