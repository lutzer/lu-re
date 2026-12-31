# lu-re.de website

html generator for lu-re.de

## Prerequisites

* install node, npm and npx

## Deployment

### Local

* run `npm install`
* run `npm run build` to build site to *dist* folder

### Deployment on server

The GitHub Action `.github/workflows/deploy.yml` builds the site and rsyncs *dist* to the server
whenever the `production` branch is pushed. It logs in as the user `deploy`, which may only write into the site folder.

* deploy the current main branch with `git push origin main:production`
* or start it by hand: *Actions → Deploy → Run workflow*

One time setup (see step 4 in the README of the `server-setup` repo): create the deploy key, run the server deploy and add these repository secrets:

* `DEPLOY_SSH_KEY`: private key of the `deploy` user
* `DEPLOY_HOST`: the server, e.g. `lu-re.de`
* `DEPLOY_KNOWN_HOSTS`: output of `ssh-keyscan -t ed25519 lu-re.de`

## Development

* run `npm install`
* run `npm run watch` to start development server

## TODO

- font suggestions: inter or rubik
- more top padding to headlines
- maybe switch inconsolata with serif for heavy text parts
- put graphic on front page on top
- maybe reduce letter spacing
- Reformat exhibition list, column with years
- meta data for projects: date, tag, role in project, 
- Fix Iphone bugs:
  - font size wrong
  - no smooth scrolling
  - iframe scrolling on front page




