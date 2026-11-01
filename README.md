# smalltowncap.com

Placeholder page for Small Town Capital, deployed to GitHub Pages at
`smalltowncap.com`.

One file (`index.html`), no build step, no dependencies, no external requests.
Styles are inline; the only other asset is `favicon.svg`.

## What it claims

Nothing. The page states the name and the word "Forming." Small Town Capital is
not an operating firm, and this page must not say or imply that it is — no
"investment firm," no "fund," no location or track-record claims — until that is
actually true.

## Contact address

There is deliberately **no contact address on the page**.

DNS is on Cloudflare and MX points at Mailgun (`mxa`/`mxb.mailgun.org`), but
delivery to a mailbox someone actually reads has never been verified. Before
publishing any address here:

1. send a live test message to it;
2. confirm it arrives in a mailbox that is read;
3. only then add the line.

Records existing is not the same as mail being delivered.

## The previous site

The full two-page site (hero, principles, topo background, webfonts) is preserved
in git history at commit `61d84a3`. To bring any of it back:

    git show 61d84a3:index.html > index.html
    git checkout 61d84a3 -- assets principles

## Deploying

GitHub Pages serves `main` at the repository root; `CNAME` holds the custom
domain. A push to `main` publishes. `ops/deploy-workflow.yml` is a reference
workflow and is **not** installed under `.github/workflows`.
