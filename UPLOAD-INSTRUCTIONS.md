# Convos with Bhavee | Website pages

This update adds the six page designs from the approved PDFs while retaining the existing cream, blush-pink and dark-brown design. It adds a responsive multi-page navigation, episode detail pages and Pages CMS integration.

## What's included

- `index.html`: home page, updated to link to the six pages
- `about.html`: About the Podcast
- `meet-bhavee.html`: Meet Bhavee
- `episodes.html`: episode index (reads CMS episodes)
- `episode.html`: one reusable episode detail template (`?slug=...`)
- `be-a-guest.html`: guest invitation and existing Google Form
- `contact.html`: general contact information and existing Google Form for guest enquiries
- `styles.css`, `script.js`, `cms-content.js`, `build.js`, `package.json`, `wrangler.jsonc`
- `public/images/logo.png`: your supplied podcast logo

## Upload safely

1. Back up the GitHub repository first, or create a new Git branch before merging changes.
2. Extract this ZIP file locally.
3. Upload the extracted files and folders to the **root** of `convoswithbhavee-ai/convoswithbhavee-website`, branch `main`, using GitHub's **Add file → Upload files**. Confirm they are not nested inside an additional folder.
4. Allow replacing existing files with the same name. **Do not delete existing** `.pages.yml`, `content/`, `content/episodes/` or any current files under `public/images/`. Your existing CMS data is not included in this ZIP.
5. Confirm Cloudflare builds with `npm run build` and `npx wrangler deploy`, with configuration `wrangler.jsonc`. Check the new deployment reports **Ready**.
6. Test the new pages before announcing them. If possible deploy on a test branch/preview first.
7. Open the browser's Network inspector if any assets are missing. `/images/logo.png`, `/styles.css` and `/content/episodes-index.json` should not give 404 errors.

## How editing works

Current CMS fields are supported automatically where present:
- Homepage: `title`, `subtitle`, `description`, `hero_image`, `website_logo`
- About: `heading`, `description`
- Host: `name`, `biography`, `portrait`
- Guest invitation: `heading`, `description`
- Social: `youtube`, `instagram`, `linkedin`
- Episodes: `title`, `guest`, `profession`, `description`, `thumbnail`, `youtube_url`, `published`

Optional extra fields can make the remaining sections editable as well. Add these to the respective `fields:` block in your **existing** `.pages.yml` (retain your existing fields):

### About the Podcast
```yaml
      - name: candid_photo
        label: Candid Podcast Still
        type: image
```

### Meet Bhavee
```yaml
      - name: moment_1
        label: Informal Photo 1
        type: image
      - name: moment_2
        label: Informal Photo 2
        type: image
      - name: moment_3
        label: Informal Photo 3
        type: image
      - name: achievements_description
        label: Achievements Description
        type: text
      - name: achievement_1
        label: Achievement 1
        type: string
      - name: achievement_2
        label: Achievement 2
        type: string
      - name: achievement_3
        label: Achievement 3
        type: string
```

### Podcast Episodes collection
```yaml
      - name: slug
        label: URL Slug
        type: string
      - name: date
        label: Publish Date
        type: string
      - name: episode_number
        label: Episode Number
        type: string
      - name: guest_bio
        label: Guest Biography
        type: text
      - name: guest_photo
        label: Guest Photo
        type: image
      - name: guest_website
        label: Guest Website
        type: string
      - name: guest_instagram
        label: Guest Instagram
        type: string
      - name: guest_linkedin
        label: Guest LinkedIn
        type: string
      - name: takeaway_1
        label: Takeaway 1
        type: string
      - name: takeaway_2
        label: Takeaway 2
        type: string
      - name: takeaway_3
        label: Takeaway 3
        type: string
```

**Privacy and contact:** The Google iframe currently uses the existing Google Form ID supplied by you, and is embedded on the home, guest and contact pages. It records responses in the Google Form's linked Sheet only after the visitor submits successfully. Its questions may differ from the more detailed Be a Guest design PDF. For a truly separate *general contact* form with Name, Email, Subject and Message, create a second Google Form and replace **only** the iframe URL in `contact.html`. Do not publish a nonfunctional form or promise automatic notifications until verified in your Google Forms settings.

**Publishing:** The website is already on a public domain. This ZIP does not make it private or draft. To edit privately, use a preview deployment or access restrictions before publishing to the public branch.

**Episode detail:** The episode list automatically creates links to `episode.html?slug=...` for each `published: true` entry. A valid YouTube link is embedded on that detail page (youtube.com or youtu.be). Unpublished items do not appear in the episode listing. No guest identities or achievements have been invented; placeholder imagery and copy remain where your PDFs had placeholders.
