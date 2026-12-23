# Viral Son – Website Files + Blogger Theme Guide

This folder is a complete, ad-free website. It also contains a **post-detail template** that you can turn into a **Blogger (Blogspot) theme**.

If you have never done anything like this before: **don't worry**. Read the guide from top to bottom and copy each step exactly. Every step says *what to do* and *why*.

> 📘 **Turning this site into a Blogger theme?** Start with **[README-BLOGGER-THEME.md](README-BLOGGER-THEME.md)** (step-by-step guide with diagrams: code on GitHub, pictures on Blogger, theme in XML). Starter file: `blogger/viralson-theme-starter.xml`.

---

## 1. What is inside this folder?

```
viralson/
├── index.html                 ← Home page (has the newsletter popup)
├── about/  community/  contact/  entertainment/
├── lifestyle/  news/  sports/  technology/  terms/
├── download/music/  download/music0/
├── posts/                     ← 11 sample articles (one folder each)
├── author/                    ← NEW: author pages
│   ├── index.html             ← list of all authors
│   └── alex-morgan/ ...       ← one bio page per author (12 in total)
├── post-template/index.html   ← clean post-detail page, made for Blogger
├── mail/index.html            ← NEW: compose-mail page (every email address opens it)
├── blogger/                   ← NEW: Blogger files (starter XML, github-upload/, ad-slots, image list)
├── docs/diagrams/             ← NEW: pictures used by the Blogger guide
├── README-BLOGGER-THEME.md    ← NEW: the Blogger theme guide
└── assets/
    ├── images/hero/home-globe.jpg   ← NEW: the home page hero picture
    ├── css/
    │   ├── common/
    │   │   ├── style.css      ← the main design (colours, layout) used by every page
    │   │   └── icons.css      ← the little icons (search, moon, arrows…)
    │   └── pages/             ← NEW: one small CSS file per page (named after the page)
    │       ├── index.css  news.css  sports.css  about.css …
    │       ├── posts/future-of-ai.css …
    │       └── author/alex-morgan.css …
    ├── js/
    │   ├── common/            ← scripts shared by many pages (menu, search, popup, comments…)
    │   │   ├── mailchimp.js   ← the ONE file where you connect Mailchimp
    │   │   ├── ads-config.js  ← NEW: switch ad slots on here
    │   │   ├── hero-slider.js ← NEW: rotating hero images
    │   │   └── inline-actions.js   ← button clicks that used to be written inside the HTML
    │   └── pages/             ← NEW: scripts that belong to ONE page only
    │       ├── sports.js  contact.js  terms.js  mail.js  post-template.js …
    │       └── posts/midnight-dreams-track.js …
    └── data/
        ├── search-index.json  ← what the site search looks through
        └── authors.json       ← all author details + who wrote / edited what
```

**Plain-English dictionary**

| Word | What it means |
|---|---|
| **HTML** | The file that holds the words and pictures of a page. |
| **CSS** | The file that makes it pretty (colours, spacing). Here: `style.css`. |
| **XML** | A strict cousin of HTML. A Blogger theme is **one single XML file**. |
| **Tag** | A piece of code in angle brackets, like `<b:section>`. |
| **Widget** | A ready-made Blogger box (popular posts, labels, search…). |
| **Label** | Blogger's word for *category/tag* on a post. |

---

## 2. See the website on your computer (30 seconds)

**Easiest way:** open the folder and double-click `index.html`. It opens in your browser.

**Better way (search works too):**
1. Install Python from python.org (free) – skip if you have it.
2. Open the `viralson` folder, click the address bar of the folder window, type `cmd`, press Enter.
3. Type `python -m http.server` and press Enter.
4. Open your browser and go to `http://localhost:8000`

> Pictures come from the internet (Unsplash), so you need to be online to see them.

---

## 3. What is new in this version

1. **Newsletter popup is back on the Home page.** It opens after **10 seconds** or when the visitor scrolls halfway. If somebody closes it, it stays hidden for **14 days**.
   *To test it again quickly, open `index.html?newsletter=1` (this ignores the 14-day rule).*
   You can change the numbers at the top of the popup script at the bottom of `index.html`: `SUPPRESSION_DAYS` and `POPUP_DELAY_SECONDS`.
2. **Author pages.** Every author has a page with: picture, bio, social profiles, then **posts written** and **posts edited** by that author. A switch in the top-right changes the cards between **Classic** and **Modern** design (the choice is remembered).
3. **Every author name and picture is clickable** (post pages, article cards on Home/News/Sports/etc.). The only place where it is *not* a link is the author's own bio page.
4. **Post-detail pages:** the hard-coded "Trending" article list in the sidebar was removed.
5. **`post-template/index.html`:** an empty post page (placeholder title, text, author, no sample articles, no sample comments) with `BLOGGER:` hints written inside it. This is the file you convert in Part B.
6. Search now also finds authors, and search links work from any folder.

### New in this version
0. **Hero images:** rotating hero sliders on every page and a single main-image hero on every article (Part G).
1. **Automatic theme:** light theme in the day, dark theme at night, from the visitor's own clock (switch time 6:30 PM / 18:30). On the home page a small box points at the theme button for 7 seconds.
2. **Menu:** on laptops and wide screens the menu shows the main links and a modern **More ▾** dropdown.
3. **"Meet the Viral Team" button** on About, Community and Contact.
4. **Footer:** now says *Powered by Colony Core* (clickable – add your link, see Part F).
5. **Report form → Mailchimp** and **Coming soon + "Notify Me When Available"** on the media players (see Part C-8).
6. **Every email address is a link** to the new compose-mail page (Part E).
7. **Ad slots** for the website and for Blogger (Part D).

### How the CSS and JavaScript files are organised
**The HTML pages now contain no code at all** – no `<style>`, no `style="…"`, no inline `<script>` and no `onclick="…"`. Everything lives in the `assets` folder:

| Kind | Where | Meaning |
|---|---|---|
| Main design | `assets/css/common/style.css` | Used by every page |
| Icons | `assets/css/common/icons.css` | Used by every page |
| **Page CSS** | `assets/css/pages/<page-name>.css` | Small tweaks that belong to that one page. Example: `news/index.html` → `assets/css/pages/news.css`; `posts/future-of-ai/` → `assets/css/pages/posts/future-of-ai.css` |
| Shared scripts | `assets/js/common/*.js` | Code several pages use (see list below) |
| **Page scripts** | `assets/js/pages/<page-name>.js` | Code used by only one page (sports tabs, contact FAQ, terms, music player…) |
| Button actions | `assets/js/common/inline-actions.js` | Replaces `onclick="…"` – the HTML tag only says `data-act="click:a1b2c3"` |

**Shared scripts (`assets/js/common/`)**

| File | What it does |
|---|---|
| `theme-init.js` | **Automatic day/night theme** (light 06:30-18:30, dark otherwise), runs first in `<head>` |
| `theme-alert.js` | Small box that points at the theme button (home page only) |
| `nav-more.js` | The "More" dropdown of the menu on laptop / wide screens |
| `notify-me.js` | The "Notify Me When Available" box (media players) |
| `ads-config.js`, `ad-slots.js` | Ad slots (settings + engine) |
| `hero-slider.js` | Rotating hero images (3 seconds, manual buttons) |
| `page-loader.js` | The loading screen |
| `header-search.js` | Menu, search box, dark-mode button |
| `footer-year.js` | Writes the current year in the footer |
| `newsletter-popup.js` | The newsletter popup |
| `mailchimp.js` | Sends emails to Mailchimp (**edit this one**) |
| `follow-button.js`, `author-bio-toggle.js`, `author-card-switch.js` | Author features |
| `comments.js`, `media-widgets.js` | Post page features |
| `category-filter.js` | Filter buttons on news/technology/entertainment/lifestyle |
| `inline-actions.js` | Button clicks (see above) |

Every page tells the scripts how deep it is with `<html data-root="../../">` – you never need to touch it.

**The numbers like `s-3fa9c1` in class names** are the old `style="…"` attributes, turned into CSS classes. Their rules are in that page's own CSS file.

### Mailchimp spaces
Four newsletter forms are ready and marked with `MAILCHIMP SPACE` comments: the **popup**, the **footer** (every page), the **sidebar** box on post pages, and a new **newsletter band** at the bottom of the Home page. They all use **one setting**, so you connect Mailchimp once. See **PART C** below.

### Follow button
Author pages and the author box under each post have a **Follow** button. It turns into **Following** and adds 1 to the follower count. It is remembered in the visitor's own browser only (it is a demo – it does not save anything on a server). To make it real on Blogger, point the button to the author's social profile or a Follow by Email form.

### Follower numbers
Each author shows a total (for example **22k**) and a count next to each social profile (for example **X 12k**). **These numbers are sample data.** To use real ones, edit `FOLLOWERS`-style values in `assets/data/authors.json` (`followers` on each social profile) and the same numbers in `author/<name>/index.html`.

### Changing who wrote / edited what
Open `assets/data/authors.json`. Each post has `"author"` and `"editor"`. The **editors are sample data** – replace them with the real ones. The author pages are plain HTML files, so after changing the JSON you also edit the matching cards in `author/<name>/index.html`.

---

# PART B – Turn it into a Blogger (Blogspot) theme

## The idea in one minute

A normal website has many files. **Blogger wants ONE file** (an `.xml` file) that contains:

1. the **design** (CSS),
2. the **page layout** (HTML),
3. special **Blogger tags** that say *"put the post title here"*, *"put the post text here"*.

Blogger reads your file and fills the tags with the real posts. So your job is:

> **Copy the design + layout into one XML file, then replace the sample text with Blogger tags.**

Think of it like a Word letter template: you keep the layout, and swap `[Name]` for the real name.

## What you need

* A free **Google account**
* A free **Blogger blog** (blogger.com)
* A text editor. Do **not** use Word. Use **Notepad++** or **VS Code** (both free).
* This folder

> ⚠️ **Honest note:** the Blogger tags below are the standard ones used by Blogger themes, but Blogger can change things over time and I could not test inside your Blogger account. **Always follow Step 2 (backup) first** and test on a **new, empty blog**, not on a blog with real readers.

---

## STEP 1 – Create a test blog

1. Go to **blogger.com** and sign in.
2. Click **Create blog**, give it any title and address (example: `viralson-test`).
3. Click **Create blog**.

## STEP 2 – Backup the original theme (never skip!)

1. In Blogger, click **Theme** (left menu).
2. Next to the orange/blue **Customize** button click the small **▼ arrow**.
3. Click **Backup / Restore** → **Download**. Keep that file safe.

If anything breaks later, upload this file again to go back.

## STEP 3 – Make your working file

1. Open Notepad++ (or VS Code).
2. Create a new file and save it as **`viralson-theme.xml`**.
3. Copy the **skeleton below** into it. This is the empty "shell" of every Blogger theme.

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<html b:version='2' class='v2' expr:dir='data:blog.languageDirection'
      xmlns='http://www.w3.org/1999/xhtml'
      xmlns:b='http://www.google.com/2005/gml/b'
      xmlns:data='http://www.google.com/2005/gml/data'
      xmlns:expr='http://www.google.com/2005/gml/expr'>

<head>
  <meta content='width=device-width, initial-scale=1' name='viewport'/>
  <title><data:blog.pageTitle/></title>

  <!-- Blogger needs this line. Do not delete. -->
  <b:include data='blog' name='all-head-content'/>

  <!-- Icons (replaces assets/css/icons.css) -->
  <link href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css' rel='stylesheet'/>

  <!-- The whole design goes inside the next tag (Step 4) -->
  <b:skin><![CDATA[
    /* PASTE style.css HERE */
  ]]></b:skin>
</head>

<body>

  <!-- HEADER + MENU (Step 5) -->
  <header>
    <a expr:href='data:blog.homepageUrl'><data:blog.title/></a>
  </header>

  <!-- MAIN AREA: Blogger puts your posts here -->
  <b:section class='main' id='main' showaddelement='no'>
    <b:widget id='Blog1' locked='true' title='Blog Posts' type='Blog' version='2'>
      <b:includable id='main' var='top'>

        <b:if cond='data:blog.pageType == "item"'>
          <!-- A SINGLE POST PAGE (Step 7) -->
          <b:loop values='data:posts' var='post'>
            <article>
              <h1><data:post.title/></h1>
              <div class='post-body'><data:post.body/></div>
            </article>
          </b:loop>
        <b:else/>
          <!-- HOME / LABEL / SEARCH PAGE = list of posts (Step 6) -->
          <b:loop values='data:posts' var='post'>
            <article>
              <h2><a expr:href='data:post.url'><data:post.title/></a></h2>
              <p><data:post.snippet/></p>
            </article>
          </b:loop>
        </b:if>

      </b:includable>
    </b:widget>
  </b:section>

  <!-- SIDEBAR (Step 8) -->
  <b:section class='sidebar' id='sidebar' showaddelement='yes'>
    <b:widget id='PopularPosts1' locked='false' title='Popular Posts' type='PopularPosts' version='2'/>
  </b:section>

  <!-- FOOTER (Step 5) -->
  <footer>© <data:blog.title/></footer>

</body>
</html>
```

**What each part does (so it is not magic):**

| Part | Meaning |
|---|---|
| First 6 lines (`<html …>`) | Tells Blogger "this is a Blogger theme". Copy exactly. |
| `all-head-content` | Blogger adds its own hidden code here. Required. |
| `<b:skin>` | The one and only place for your CSS. |
| `<b:section>` | A "room" in the page where widgets/posts live. |
| `<b:widget … type='Blog'>` | The widget that shows your posts. |
| `<b:if> … <b:else/> … </b:if>` | "If this is a post page do A, otherwise do B". |
| `<b:loop>` | "Repeat this block for every post". |

## STEP 4 – Add the design (CSS)

1. Open `assets/css/common/style.css` in your editor.
2. Select everything (`Ctrl + A`), copy (`Ctrl + C`).
3. In `viralson-theme.xml` replace the line `/* PASTE style.css HERE */` with what you copied.
3b. Blogger accepts only ONE file, so also paste the page CSS files below it (the same place, one after another): `assets/css/pages/index.css`, `news.css`, `posts/…`, `author/…` – or just the ones for the pages you use. Their class names (`s-xxxxxx`) never clash, so you can paste them all.
4. **Do not** copy `assets/css/common/icons.css`. The skeleton already loads the icons from the internet (the `<link … font-awesome …>` line). That is simpler and keeps your file small.

## STEP 5 – Add header, menu and footer

1. Open `post-template/index.html` in your editor.
2. Find `<header> … `</header>` (top menu) and copy it into your XML, replacing the simple `<header>` in the skeleton.
3. Do the same with `<footer>` … `</footer>`.
4. Fix the menu links. Blogger does not have folders like `/news/`. Use these instead:

| Menu item | Replace `href="../news/index.html"` with |
|---|---|
| Home | `expr:href='data:blog.homepageUrl'` |
| News | `href='/search/label/News'` |
| Entertainment | `href='/search/label/Entertainment'` |
| Technology | `href='/search/label/Technology'` |
| Sports | `href='/search/label/Sports'` |
| Lifestyle | `href='/search/label/Lifestyle'` |
| About / Contact | `href='/p/about.html'` and `href='/p/contact.html'` (you create these as **Pages**, see Step 10) |

   *A "label" page lists every post that has that label. So give each post a label such as `News`.*

> **Important:** in Blogger's XML, use **single quotes** for the tag attributes: `href='...'`. And when you write `expr:href` you are saying "this is a calculated value".

## STEP 6 – The list of posts (Home page)

Inside the `<b:else/>` part of the skeleton you will see a simple `<article>`. Replace it with a card from the website. Open `index.html`, copy **one** post card (`<article class="post-card"> … </article>`) and replace the sample words with tags:

| In the sample card | Replace with |
|---|---|
| Post title text | `<data:post.title/>` |
| Link to the post (`href="…/index.html"`) | `expr:href='data:post.url'` |
| Short text under the title | `<data:post.snippet/>` |
| Date | `<data:post.timestamp/>` |
| Author name | `<data:post.author/>` |
| Picture address (`src="https://images…"`) | `expr:src='data:post.thumbnailUrl'` |
| First label / category | see the label loop below |

**Showing labels (categories):**

```xml
<b:loop values='data:post.labels' var='label'>
  <a expr:href='data:label.url'><data:label.name/></a>
</b:loop>
```

*Tip:* wrap the picture in `<b:if cond='data:post.thumbnailUrl'> … </b:if>` so posts without a picture don't show an empty box.

## STEP 7 – The single post page (this is `post-template`)

Open `post-template/index.html`. Inside it you will find notes that start with **`BLOGGER:`** — they tell you exactly what to swap. Copy the `<section class="breadcrumb">` and `<section class="post-detail-section">` blocks into the `<b:if cond='data:blog.pageType == "item"'>` part of your XML, then swap:

| Placeholder in the template | Blogger tag |
|---|---|
| `Post Title Goes Here` | `<data:post.title/>` |
| The sample paragraphs inside `post-body` | `<data:post.body/>` (Blogger fills the full post text) |
| `Month DD, YYYY` | `<data:post.timestamp/>` |
| `Author Name` | `<data:post.author/>` |
| `Category` / `#Label` | the label loop from Step 6 |
| Comments area | `<b:include data='post' name='comments'/>` |

You can skip the template's comment script (`assets/js/pages/post-template.js` and `assets/js/common/comments.js`) and use Blogger's own comment box (the line above) – it is safer.

## STEP 8 – The sidebar

The sample article lists were removed from the sidebar on purpose. In Blogger the sidebar is built with **widgets**:

1. Keep the `<b:section class='sidebar' …>` from the skeleton.
2. After uploading the theme (Step 11) go to **Layout** in Blogger.
3. In the sidebar click **Add a Gadget** and pick: **Popular Posts**, **Labels**, **Follow by Email** (your newsletter), **Search Box**.

No code needed — Blogger does it with clicks.

## STEP 9 – The newsletter popup

1. Copy the popup **HTML** from `index.html`: it starts at `<!-- Sitewide Newsletter Popup Modal -->` and ends at the `</div>` that closes the popup (just before the first `<script`). Paste it just **before** `</body>` in your XML (make sure every tag is closed).
2. Its code is in `assets/js/common/newsletter-popup.js`. Open it and find this line:
   `const isIndexPage = document.body.getAttribute('data-page') === 'home';`
   Replace it with:
   `const isIndexPage = window.location.pathname === '/';`
3. Blogger needs ONE file, so copy the code of these files (in this order) into script blocks before `</body>`:
   `common/theme-init.js`, `page-loader.js`, `header-search.js`, `nav-more.js`, `footer-year.js`, `newsletter-popup.js`, `mailchimp.js`, `inline-actions.js`, `theme-alert.js` (home page only), then the feature scripts you want (`comments.js` is not needed if you use Blogger's comment box).
   In `header-search.js` replace the line `window.__SITE_ROOT = document.documentElement.getAttribute('data-root') || '';` with `window.__SITE_ROOT = '/';`.
4. **XML rule for scripts:** put each script's code between these two lines so Blogger does not choke on `&` and `<`:

```xml
<script>
//<![CDATA[
   ...the JavaScript code...
//]]>
</script>
```

5. The popup collects emails through Mailchimp. Follow **PART C** to connect it. Until it is connected, the popup only shows a "not connected" message.

## STEP 10 – The author pages

Blogger has **no built-in "author page" system**, so we use Blogger **Pages**. Do this once per author:

1. In Blogger click **Pages → New page → Blank page**.
2. Title it with the author's name (e.g. `Alex Morgan`).
3. Click the pencil icon, switch to **HTML view** (the `<>` button).
4. Open `author/alex-morgan/index.html`, copy everything inside `<main>` … `</main>`, paste it into the page.
5. Click **Publish**. The page address will be something like `/p/alex-morgan.html`.
6. Replace the author links on your theme: `../author/alex-morgan/index.html` → `/p/alex-morgan.html`.

**Posts written / edited by an author:** give every post a label such as `By Alex Morgan` and `Edited by Alex Morgan`, then link the "Posted" and "Edited" headings to
`/search/label/By%20Alex%20Morgan` and `/search/label/Edited%20by%20Alex%20Morgan`.
Blogger will list them automatically — no manual updating.

Also create **Pages** for **About** and **Contact** (copy the `<main>` part of `about/index.html` and `contact/index.html` the same way).

## STEP 11 – Upload the theme

**Option A – paste (easiest):**
1. Blogger → **Theme** → **▼ arrow next to Customize** → **Edit HTML**.
2. Click inside the code box, press `Ctrl + A` (select all), press `Delete`.
3. Open `viralson-theme.xml`, `Ctrl + A`, `Ctrl + C`, go back and `Ctrl + V`.
4. Click the **Save** (disk) icon.

**Option B – upload file:**
1. Blogger → **Theme** → **▼ arrow next to Customize** → **Backup / Restore**.
2. Click **Upload** and choose `viralson-theme.xml`.

Then open **View blog** and check: Home page, a post, a label page (`/search/label/News`), a Page.

## STEP 12 – If Blogger shows an error

Blogger is strict. 95 % of errors are one of these:

| Error message (or symptom) | What to do |
|---|---|
| *"…not well formed… XML elements must be closed"* | Every tag must be closed. Change `<br>` → `<br/>`, `<img …>` → `<img … />`, `<meta …>` → `<meta … />`, `<input …>` → `<input … />`, `<link …>` → `<link … />`. |
| *"The entity name must immediately follow the '&'"* | A lone `&` is not allowed. Write `&amp;`. In JavaScript wrap the code in `//<![CDATA[ … //]]>` (Step 9). |
| *"Attribute name … Open quote is expected"* | Mixed quotes. Use `'single'` quotes around Blogger tags, and `"double"` quotes only *inside* the cond text. |
| Page is blank / design missing | The CSS was not pasted inside `<b:skin><![CDATA[ … ]]></b:skin>`. |
| Icons are squares or missing | The Font Awesome `<link …>` line is missing in `<head>`. |
| A tag like `<data:post.title/>` shows nothing | You put it outside the `<b:loop values='data:posts' var='post'>` block. It only works inside. |
| You cannot fix it | Upload the backup from Step 2 and start again from a fresh copy. |

**Golden rules of Blogger XML (print these!)**
1. Everything is closed: `<tag></tag>` or `<tag/>`.
2. `&` is written `&amp;`.
3. All JavaScript goes between `//<![CDATA[` and `//]]>`.
4. All CSS goes inside `<b:skin><![CDATA[ … ]]></b:skin>`.
5. Blogger tags use single quotes: `expr:href='data:post.url'`.
6. One file only. No separate `.css` or `.js` files (use the web address of a CDN or an image host instead).
7. Pictures: upload them to a post in Blogger (or Imgur, Google Photos) and use their web address.

## STEP 13 – Go live

1. Write your first real post: **Posts → New post**. Add a **label** (News, Technology…) and a picture.
2. Check how it looks on your phone (Blogger → **View blog** on your phone).
3. When happy, repeat Step 11 on your real blog. *(Your real blog's own backup first!)*
4. **Blog settings → Custom domain** if you own a domain such as `viralson.com`.

---

# PART C – Connect Mailchimp (your own mailing list)

**What happens after you connect:** a visitor types their email in any of the 4 forms → it lands in your Mailchimp **audience** → Mailchimp emails them to confirm → you can send them newsletters from Mailchimp.

> Until you finish C-3, the forms show the message *"Newsletter is not connected yet"*. Nothing breaks.

## C-1. Create the Mailchimp side (about 10 minutes)

1. Go to **mailchimp.com** and sign up (there is a free plan to start; limits can change, so check their pricing page).
2. Mailchimp asks for a **business address** – it is shown at the bottom of every email by law. Fill it in.
3. Create your list: click **Audience** → **Create audience** (or use the one it made for you). Name it `Viral Son Readers`.
4. Open **Audience → Settings → Audience name and defaults** and check the **"From" name and email** (use an address you own, like `hello@yourdomain.com`).

## C-2. Copy your form address

1. In Mailchimp go to **Audience → Signup forms**.
2. Click **Embedded forms**.
3. A box of code appears. Find the part that looks like this:

```
<form action="https://viralson.us21.list-manage.com/subscribe/post?u=1a2b3c4d5e6f&amp;id=9z8y7x6w5v" method="post" ...>
```

4. Copy **only the address between the quotes** (starting with `https://` and ending after `id=…`).
   * It must contain `list-manage.com/subscribe/post?` and both `u=` and `id=`.
   * If it shows `&amp;` in the middle, that is fine – the site understands it.
   * Do **not** copy an "API key". You never need it. Never put an API key on a website.

## C-3. Paste it into the website (the only edit)

1. Open **`assets/js/common/mailchimp.js`** in Notepad++ / VS Code.
2. Near the top find:

```js
window.VIRALSON_MAILCHIMP = {
    action: 'PASTE_YOUR_MAILCHIMP_FORM_ACTION_URL_HERE'
};
```

3. Replace `PASTE_YOUR_MAILCHIMP_FORM_ACTION_URL_HERE` with your address (keep the quotes `'…'`). Save.
4. Open the website (see section 2), type **your own email** in the Home page band at the bottom, press **Subscribe**.
5. You should see: *"Almost done! Please check your inbox and confirm your subscription."*
6. Check your inbox, click Mailchimp's confirm link, then look in **Audience → All contacts** – you are there. ✅
7. Test the other forms too: footer, sidebar (open any post), popup (`index.html?newsletter=1`).

## C-4. Choose how emails are sent

| Goal | In Mailchimp |
|---|---|
| Send a newsletter by hand | **Create → Email → Regular**, choose your audience, design, **Send** |
| Welcome email for new people | **Automations → Welcome new subscribers** |
| Auto-email every new blog post | **Create → Email → Automated → RSS** (feed address below). Availability depends on your Mailchimp plan. |
| Stop fake sign-ups | **Double opt-in** (people must click a confirm link). It is on by default; keep it on. |

Your Blogspot RSS feed address (replace the name):
`https://YOURBLOG.blogspot.com/feeds/posts/default?alt=rss`

## C-5. Make your emails look professional (recommended)

1. Buy/connect a custom domain (for example `viralson.com`).
2. In Mailchimp: **Account → Settings → Domains → Verify a domain** and follow the steps (they give you DNS records to add at your domain company).
3. Send **From** an address on your own domain, not a free Gmail address. This helps emails reach the inbox instead of spam.
4. Always keep Mailchimp's **unsubscribe** link and your address in the emails. Privacy laws in many countries require it.

## C-6. Using Mailchimp on your **Blogspot** theme

Choose **one** of these two ways:

**Way 1 – keep our forms (recommended, looks the same as the design)**
1. Open `assets/js/common/mailchimp.js`, set your address (C-3), copy **all** the code in it.
2. In your `viralson-theme.xml`, just before `</body>`, add:

```xml
<script>
//<![CDATA[
   ...paste the whole content of mailchimp.js here...
//]]>
</script>
```

3. Keep the forms exactly as they are in the HTML. Every form that has `data-mailchimp` is connected automatically. In XML, tags must be closed: write `<input ... />`.
4. The newsletter band (`<section class="mailchimp-band">` in `index.html`) and the popup use the same markup – copy them into your theme where you want them.

**Way 2 – use Mailchimp's own embed form**
1. Copy the full code from **Audience → Signup forms → Embedded forms**.
2. In Blogger: **Layout → Add a Gadget → HTML/JavaScript**, paste the code, **Save**.
3. Or paste it inside the home page space marked `<div id="mailchimp-embed-space">` and delete our form next to it.
4. Mailchimp's embed code comes with its own styling, so it will look different from the site design.

## C-7. Mailchimp problems and fixes

| Problem | Fix |
|---|---|
| *"Newsletter is not connected yet"* | You did not paste your address in `assets/js/common/mailchimp.js`, or it is missing `u=` / `id=`. Copy it again (C-2). |
| *"No answer from Mailchimp"* | You are offline, an ad-blocker is blocking Mailchimp, or the address is wrong. Try another browser or turn the blocker off. |
| *"…is already subscribed"* | Normal – that email is already on your list. |
| *"Too many subscribe attempts"* | Mailchimp slows repeated tests. Wait a few minutes. |
| No confirmation email | Look in Spam. Check the audience has a valid "From" email (C-1 step 4). |
| Works on your computer, not in Blogger | The script was not placed inside `//<![CDATA[ … //]]>` or not before `</body>` (C-6). |


## C-8. Report form and "Notify Me" (new)

These two features also send to Mailchimp, with the extra details stored in **audience fields**.

1. In Mailchimp open **Audience → Settings → Audience fields and *|MERGE|* tags**.
2. Click **Add a field → Text** five times and use exactly these **tags** (the name you read next to *|MERGE|*):
   `SOURCE`, `REASON`, `DETAILS`, `PAGEURL`, `COMMENTID`.
3. If you used different tag names, change them in `assets/js/common/mailchimp.js` (the `fields` part).
4. Test:
   * On a post page click **Report** under a comment, fill the reason and **your email**, press **Confirm & Report**. In Mailchimp open the contact: the reason, message, page address and comment id are in its fields (`SOURCE` = `comment-report`).
   * On a post page click **Notify Me When Available** in the media section, enter an email. The contact appears with `SOURCE` = `notify:media-widgets:…`.
5. **To get an alert for every complaint:** in Mailchimp go to **Audience → Settings → Email notifications** (or create an **Automation** triggered by a tag) and add your own email. If you want to filter complaints, add a Mailchimp **tag** and write its ID in `tags: { report: '…' }`.
6. **Good to know:**
   * Mailchimp is a mailing tool, not a help-desk. A person who is *already* on your list cannot add a new complaint through the form (Mailchimp answers "already subscribed"). The site then offers **"Send this report by email instead"**, which opens the compose-mail page with everything filled in.
   * Text fields are short. The report details are cut at 250 characters.
   * To email everybody who clicked *Notify Me* when the media players are ready, create a segment with `SOURCE` *contains* `notify:media-widgets` and send them a campaign.
   * Until Mailchimp is connected (C-3), the report form works in **demo mode** (it only marks the comment on that device) and Notify Me shows a "not connected" message.


---

# PART D – Ad slots (website version + Blogger version)

Ad slots are **already placed** on every page, in quiet spots that do not cover your posts. They stay **invisible** until you switch them on, so visitors never see empty boxes.

| Slot name | Where it is | Pages |
|---|---|---|
| `home-1` | between "Featured Articles" and "Latest News" | Home |
| `home-2` | after the Entertainment block, before the "Be Part of the Conversation" band | Home |
| `category-1` | after the featured / first article | News, Entertainment, Technology, Sports, Lifestyle |
| `category-2` | after the last article of the list | the same 5 pages |
| `post-1` | right after the article text and the share row, **before** the author box | every article page (+ music pages and the Blogger template) |
| `page-1` | at the bottom of the content | About, Community, Contact, Terms, author pages, Viral Team page |

**See where they are (no ads needed):** add `?ads=preview` to any address, for example `index.html?ads=preview`. Dotted boxes appear.

## D-1. Other platforms (Netlify, your own hosting, WordPress-style sites…) – Google AdSense

1. Open **`assets/js/common/ads-config.js`**.
2. Set `enabled: true`.
3. Put your publisher id in `adsenseClient`, for example `'ca-pub-1234567890123456'`.
4. In AdSense go to **Ads → By ad unit → Display ads**, create one unit per slot name above, and copy each unit's **slot number** (about 10 digits) into the matching `adsenseSlot: '...'`.
5. Save, upload, wait a little (new ad units can need time to start showing). You can reuse one unit number for several slots if you prefer.
6. Other ad networks: paste their code into `html: '...'` for the slot (keep it on one line, or use backticks).

## D-2. Blogger (Blogspot) version

Blogger cannot run `ads-config.js`. It uses **sections**, which you fill with a gadget by clicking:

1. Open **`blogger/ad-slots-blogger.xml.txt`** (in this folder).
2. Copy part **1 (style)** into your `<b:skin><![CDATA[ … ]]></b:skin>`.
3. Copy the `<b:section …/>` blocks (parts 2-5) into your theme at the place written in the comment above each one (home ×2, category ×2, post ×1, other pages ×1).
4. Save the theme, open **Layout**. Every slot appears as a box with **Add a Gadget**.
5. Choose **AdSense** (if your blog is linked to AdSense) or **HTML/JavaScript** and paste your ad code from AdSense.
6. If a slot does not appear in Layout, read part 6 at the bottom of the snippet file.

> Do not put more than one gadget in a slot (`maxwidgets='1'`). Keep ads away from the post text – the slots are already placed for that.

---

# PART E – The email composer (`mail/index.html`)

**Every email address on the website is now a link.** Click it and the **Compose mail** page opens with the **To** box already filled in.

| Box | What it does |
|---|---|
| **From** (required) | The visitor's own address, so you know where to reply. A badge shows *Not verified* or *Verified with Google*. |
| **To** | Filled from the address that was clicked. The pencil lets the visitor choose another team address. |
| **Subject** | Short topic (up to 120 characters). |
| **Message** | The long text (up to 5,000 characters). |

There is a **Classic / Modern** switch (top right), just like the author pages.

## E-1. How the message is really sent

A website **cannot send email by itself**. Choose one:

* **Nothing to set up (works now):** after the visitor presses **Send**, the page shows buttons: *Open in my email app*, *Open in Gmail*, *Copy message*. Everything is already filled in.
* **Real sending from the page (recommended):** use a free form service such as **Formspree** or **Netlify Forms**.
  1. Create a form there that forwards to your inbox (for example `info@viralson.com`).
  2. Copy the form address it gives you.
  3. Open **`assets/js/pages/mail.js`**, find `endpoint: ''` and paste the address between the quotes. Save.
  4. Send a test. A green "Message sent" screen means it worked.

## E-2. "Verify with Google" (optional)

1. Go to **console.cloud.google.com**, create a project.
2. **APIs & Services → OAuth consent screen** → fill the basic details.
3. **Credentials → Create credentials → OAuth client ID → Web application**. Add your website address in *Authorized JavaScript origins*.
4. Copy the **Client ID** into `googleClientId: ''` in `assets/js/pages/mail.js`.
5. Now the button works and fills the *From* box with the Google address (badge turns green).
6. Want to **force** verification? Set `requireVerified: true`.

> **Honest note about security:** the page only *reads* Google's answer. To be 100 % sure nobody faked it, your form service/server must check the `google_id_token` that is sent with the message. If that is not needed for you, ignore this.

---

# PART F – Quick settings for the other new features

| Feature | Where to change it |
|---|---|
| **Auto day / night theme** | `assets/js/common/theme-init.js` – `DAY_START` (06:30) and `NIGHT_START` (18:30). Uses the visitor's own clock and time zone. If a visitor taps the theme button, their choice stays until the next sunrise / sunset. |
| **Theme alert box (home page)** | `assets/js/common/theme-alert.js` – `SECONDS = 7` (keep between 5 and 8). It shows the time in the visitor's own format (6:30 PM or 18:30). |
| **Menu "More" dropdown** | `assets/js/common/nav-more.js` – the numbers in `visibleCount()` decide how many links show on small laptops (3), laptops (5) and wide screens (6). Phones keep the normal menu. |
| **Footer "Powered by Colony Core"** | Search all pages for `class="powered-by" href="#"` and replace `#` with the Colony Core website address (a code editor's *Find in files* does this in one go). |
| **Meet the Viral Team buttons** | On About, Community and Contact. They open `author/index.html`, now titled **The Viral Team**. |


---

# PART G – Hero images (rotating sliders)

Every page now starts with a hero image area.

| Page | What the hero shows | Clickable? |
|---|---|---|
| **Home** | Your **globe image** as the background, with a rotating slider of the **top 5 categories** (News, Entertainment, Technology, Sports, Lifestyle) | Yes – each slide opens its category |
| **News, Entertainment, Technology, Sports, Lifestyle** | **Top 5 trending articles** of that category (ranked #1 to #5, in the order of that page: featured story first) | Yes – each slide opens the article (Sports tabs open the right tab) |
| **About, Community, Contact, Terms, Viral Team** | 5 images that match the page focus (newsroom, community, get in touch, trust, team) | About / Community / Contact: yes. Terms / Team: no |
| **Every article (post detail)** | Only the **main image of that post**, as one wide banner (no rotation, so no buttons) | No |

**How the rotating sliders behave**
* They slide **sideways**, one image every **3 seconds**.
* The visitor can rotate by hand: **left / right arrow buttons**, the **dots**, the keyboard arrow keys, or by **swiping** on a phone.
* A **Pause / Play** button stops or starts the automatic rotation. It also pauses by itself while the mouse is over the slider or the browser tab is hidden. After a manual click the 3-second wait starts again.
* Visitors who ask their device to reduce motion get a slider that starts paused.

**Change things (easy)**
* **Speed:** in any page, find `data-interval="3000"` (milliseconds) and change it. 3000 = 3 seconds.
* **Home globe picture:** replace the file `assets/images/hero/home-globe.jpg` with another image of the same name.
* **Home categories / page images:** each slide is a small block of HTML in its page (look for the comment `HERO SLIDER`). Change the image address (`src`), title, text and link (`href`).
* **Category slides:** they were built from the 5 first articles on each category page. To change which article is #1, edit the slider of that page.
* All the rotation code is in `assets/js/common/hero-slider.js`; the design is the "HERO SLIDERS" part at the end of `assets/css/common/style.css`.

**On Blogger:** use the same HTML blocks. Replace the fixed articles with a loop over your posts, for example the category slider: `<b:loop values='data:posts' var='post'>` with `<data:post.url/>`, `<data:post.title/>` and `<data:post.thumbnailUrl/>` (see Step 6 of Part B), keep only the first 5 posts, and paste `hero-slider.js` with the other scripts (see Step 9).


---

## Quick cheat-sheet of Blogger tags

| What you want | Tag |
|---|---|
| Blog title | `<data:blog.title/>` |
| Home address | `expr:href='data:blog.homepageUrl'` |
| Browser tab title | `<data:blog.pageTitle/>` |
| "What kind of page is this?" | `data:blog.pageType` → `item` (post), `index` (home/list), `static_page` (Page) |
| Post title | `<data:post.title/>` |
| Post full text | `<data:post.body/>` |
| Post short text | `<data:post.snippet/>` |
| Post address | `expr:href='data:post.url'` |
| Post date | `<data:post.timestamp/>` |
| Author name | `<data:post.author/>` |
| Post picture | `expr:src='data:post.thumbnailUrl'` |
| Labels | `<b:loop values='data:post.labels' var='label'>…<data:label.name/>…</b:loop>` |
| Comments | `<b:include data='post' name='comments'/>` |
| Repeat for each post | `<b:loop values='data:posts' var='post'> … </b:loop>` |
| If / else | `<b:if cond='…'> … <b:else/> … </b:if>` |

If a tag ever shows empty, search for **"Blogger layouts data tags"** in Google — Blogger's own help page lists every official tag.

---

## Credits and licence

* Icons: Font Awesome Free (CC BY 4.0) – https://fontawesome.com/license/free
* Photos: Unsplash (loaded from the internet).
