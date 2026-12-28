# Viral Son → Blogger (Blogspot) Theme
## The complete step-by-step guide for a complete beginner (with diagrams and workflows)

> **Your setup:** the **CSS and JavaScript** live in a **public GitHub repository**. The **images and other files** live on **Blogger** (a "Media Library" page and your posts). The **theme XML** is the small file that ties everything together.
> **How to use this guide:** read from top to bottom and do **one step at a time**. After each phase there is a **✔ Checkpoint** – do not continue until it passes.
> **Time needed:** about **6 to 8 hours**, spread over a few days. Nothing here can damage your real blog if you follow **Step 3 (backup)**.

> ⚠️ **Honest note.** The XML starter file was checked for correct XML structure, and the CSS/JS files were tested in a browser that behaves like a Blogger page. I could **not** test inside a real Blogger account, and Blogger can change its tags over time. That is why you will **test on a brand-new empty blog first** and keep a backup.

---

## READ THIS FIRST – the two theme files

| File | What it is | Use it for |
|---|---|---|
| **`blogger/viralson-theme.xml`** | The **COMPLETE theme** (about 160 KB): header and menu, home, the 5 category pages, article pages with the main-image hero, sidebar, footer, newsletter band, the **6 pages inside the XML** (About, Contact, Community, Terms, Compose mail, Viral Team) **plus the 12 author pages**, the hero sliders, the popup, and **all ad slots** (the 6 original ones restored). | **This is the file you upload.** |
| `blogger/viralson-theme-starter.xml` | A small skeleton with the same markers. | Learning how the XML is built. |

**With the complete file you only replace 6 placeholders** (use **Find and Replace**, `Ctrl + H`):

| # | Find | Replace with | Where |
|---|---|---|---|
| 1 | `YOUR-GITHUB-USERNAME` | your GitHub user name | 3 places |
| 2 | `YOUR-REPO` | your repository name (for example `viralson-theme-assets`) | 3 places |
| 3 | `v1.0.0` | your release tag | 3 places |
| 4 | `PASTE-THE-BLOGGER-IMAGE-ADDRESS-OF-home-globe.jpg-HERE` | the Blogger address of the globe picture (step 6) | 1 place |
| 5 | `PASTE_YOUR_MAILCHIMP_FORM_ACTION_URL_HERE` | your Mailchimp form address (README Part C) | 1 place (can wait) |
| 6 | the `href='#'` of **Powered by Colony Core** | the real web address | footer |

Then follow the steps below. **Steps 9-17 are already done inside the complete file**: read them to understand what is inside and how to customise it. What is still yours to do:

* upload the 3 files to GitHub (steps 4-5) and the globe picture to Blogger (step 6),
* give your posts a **picture** and a **label** (News, Entertainment, Technology, Sports, Lifestyle),
* optional: for each author give posts the labels `By <Name>` and `Edited by <Name>` (the author pages link to them),
* replace the sample Unsplash pictures of the fixed slides / pages with your Blogger pictures (`blogger/image-manifest.md`).

> **If Blogger refuses the file with a message about the includable `comments`:** delete the one line `<b:include data='post' name='comments'/>` (the Blogger comment box then does not show) and use **Plan B** in the troubleshooting table later.

---

## Contents
0. The 60-second summary
1. Where every file lives (the 3 homes)
2. The whole process, mapped (workflow + roadmap)
3. Words you will meet
4. Inside the XML file (anatomy + property reference)
5. How one file shows many pages (routing)
6. What you replace by what (mapping)
7. **The steps:** Phase A (1-3) · B (4-5) · C (6) · D (7-8) · E (9-13) · F (14-17) · G (18-20)
8. Everyday workflows (after the blog is live)
9. Troubleshooting · Appendices

---

## 0. The 60-second summary

* A normal website = **many files** (pages, CSS, JavaScript, images).
* A Blogger theme = **one file** ending in `.xml`.
* Your **code** (design + scripts) sits on **GitHub** and is *linked* from the XML with three small lines.
* Your **pictures** sit on **Blogger** and are *linked* by their web address.
* Your XML keeps only: the **page structure**, the **Blogger tags** (the "XML properties" such as `<data:post.title/>`), the **links** and a small **settings block**.
* Blogger reads the XML and fills the tags with your real posts.

![The three homes](docs/diagrams/01-big-picture.png)

---

## 1. Where every file lives (the 3 homes)

![Where every file lives](docs/diagrams/07-where-files-live.png)

| Home | What goes there | Why there |
|---|---|---|
| **GitHub** (public repo) | `css/viralson-theme.css`, `js/theme-init.js`, `js/viralson-main.js` | Blogger **cannot store** CSS / JavaScript files. GitHub can, for free. |
| **Blogger** (Media Library page + posts) | home globe picture, logos, hero pictures, post pictures | Blogger stores **images**. |
| **The theme XML** | structure, Blogger tags, 3 GitHub links, 1 image address, settings (Mailchimp…) | This is the only thing Blogger itself reads. |

> **Important – do not link GitHub files directly from `raw.githubusercontent.com`.** GitHub sends those files as plain text, so browsers **refuse to use them as CSS / JavaScript**. This guide uses **jsDelivr**, a free service that serves GitHub files correctly. A link looks like this:
> `https://cdn.jsdelivr.net/gh/YOUR-GITHUB-USERNAME/YOUR-REPO@v1.0.0/css/viralson-theme.css`
> *(your username) / (your repo name) @ (a version you create in step 5) / (the file)*

The files for GitHub are ready in the project folder **`blogger/github-upload/`** (3 files). They are already adapted for Blogger (search reads Blogger's feed, the popup knows the Blogger home address, the home picture comes from a CSS variable).

---

## 2. The whole process, mapped

### 2.1 The master workflow (who does what)

![Master workflow](docs/diagrams/08-master-workflow.png)

### 2.2 The 7 phases

![Roadmap](docs/diagrams/05-roadmap.png)

| Phase | Steps | What you do | Time |
|---|---|---|---|
| **A – Prepare** | 1-3 | Accounts, test blog, labels, backup | 30 min |
| **B – Code on GitHub** | 4-5 | Repo, upload 3 files, release `v1.0.0` | 30 min |
| **C – Images on Blogger** | 6 | Media Library page, web addresses | 30 min |
| **D – XML shell** | 7-8 | Root + head properties, GitHub links, image variable, settings | 30 min |
| **E – Layout blocks** | 9-13 | Menu, hero sliders, home, category, post | 2-3 h |
| **F – Widgets and pages** | 14-17 | Sidebar, pages inside the XML, footer, ads | 1-2 h |
| **G – Test and go live** | 18-20 | Upload, test, publish | 1 h |

---

## 3. Words you will meet

| Word | Plain meaning |
|---|---|
| **XML** | A very strict text format. Like HTML, but *every* tag must be closed and every `&` written `&amp;`. |
| **Tag** | A word in angle brackets, like `<b:section>`. |
| **Property / attribute** | A setting inside a tag, like `id='main'` or `expr:href='data:post.url'`. |
| **Blogger tag** | A tag Blogger replaces with real content, for example `<data:post.title/>`. |
| **Widget** | A ready-made Blogger box: posts, popular posts, labels, search… |
| **Section** (`<b:section>`) | A "room" in the page where widgets live. |
| **Includable** (`<b:includable>`) | The recipe that says how a widget draws itself. |
| **Label** | Blogger's word for category. We use 5: News, Entertainment, Technology, Sports, Lifestyle. |
| **Page type** | What the visitor opened: a post, the home, a list… (`data:blog.pageType`). |
| **CDATA** | A "safe box" `<![CDATA[ … ]]>` where CSS / JavaScript may contain `&` and `<`. |
| **Repository (repo)** | A folder of files on GitHub. **Public** = anyone can read it (needed). |
| **Commit** | Saving a change on GitHub. |
| **Release / tag** | A named, frozen copy of your repo (example `v1.0.0`). Your XML points to it. |
| **CDN / jsDelivr** | A fast delivery service. It turns a GitHub file into a normal web link. |
| **CSS variable** | A named value, e.g. `--home-globe-image`, that the CSS file reads. It lets the picture address live in Blogger. |

---

## 4. Inside the XML file

### 4.1 The anatomy picture

Every property you insert lives in one of these places. Green = **links to GitHub**, purple = **Blogger picture**, yellow = what you fill most.

![Anatomy of the XML file](docs/diagrams/02-xml-anatomy.png)

```
<html b:version='2' class='v2' expr:dir=… xmlns:b … xmlns:data … xmlns:expr …>     ◀── ROOT PROPERTIES            (step 7)
│
├── <head>
│     ├── <meta name='viewport'/>  +  <title><data:blog.pageTitle/></title>         ◀── step 7
│     ├── <b:include data='blog' name='all-head-content'/>   (REQUIRED)              ◀── step 7
│     ├── <link href='https://cdn.jsdelivr.net/gh/USER/REPO@v1.0.0/css/viralson-theme.css'/>   ◀── GITHUB   (step 8)
│     ├── <script src='…/js/theme-init.js'></script>                                  ◀── GITHUB   (step 8)
│     └── <b:skin><![CDATA[ :root { --home-globe-image: url('BLOGGER IMAGE'); } ]]></b:skin>   ◀── BLOGGER picture (step 8)
│
└── <body expr:class='"pt-" + data:blog.pageType'>
      ├── page loader + search window + newsletter popup (HTML blocks)               ◀── step 9
      ├── HEADER + MENU                                                              ◀── step 9
      ├── <b:section id='main'> → <b:widget type='Blog'> → <b:includable id='main'>
      │        <b:if> POST │ CATEGORY │ HOME + in-XML pages </b:if>                  ◀── steps 10-13, 15
      ├── <b:section id='sidebar'>  widgets                                          ◀── step 14
      ├── NEWSLETTER BAND + FOOTER + <b:widget type='Attribution'> (REQUIRED)        ◀── step 16
      ├── AD SLOTS <b:section id='ad-…' maxwidgets='1'/>                             ◀── step 17
      ├── <script> //<![CDATA[ SETTINGS: Mailchimp, mail //]]> </script>             ◀── step 8
      └── <script src='…/js/viralson-main.js'></script>                              ◀── GITHUB   (step 8)
```

### 4.2 The XML property reference (keep this open while you work)

**A. Root properties** (first lines – copy exactly)

| Property | What it does |
|---|---|
| `b:version='2'` | Tells Blogger this is a "layouts" theme. |
| `class='v2'` | Standard class Blogger themes carry. |
| `expr:dir='data:blog.languageDirection'` | Text direction of your blog language. |
| `xmlns:b`, `xmlns:data`, `xmlns:expr` | Introduce the 3 "dialects": `b:` (structure), `data:` (values), `expr:` (calculated attributes). Without them the tags are not understood. |

**B. Head properties**

| Tag | What it does |
|---|---|
| `<meta content='width=device-width, initial-scale=1' name='viewport'/>` | Makes the site fit phones. |
| `<title><data:blog.pageTitle/></title>` | Browser-tab title. |
| `<b:include data='blog' name='all-head-content'/>` | Blogger adds its hidden code here. **Required.** |
| `<link href='…css' rel='stylesheet'/>` | Loads your design from GitHub. |
| `<script src='…js'>/* name */</script>` | Loads a script from GitHub. *(Write it with a closing tag, never `<script …/>`.)* |
| `<b:skin><![CDATA[ … ]]></b:skin>` | Blogger's CSS box. Here it only holds the picture variable. |

**C. Structure properties**

| Tag / property | What it does |
|---|---|
| `<b:section class='main' id='main' showaddelement='no'>` | A room for widgets. `id` must be unique. `showaddelement='yes'` lets you add gadgets by clicking in *Layout*. `maxwidgets='1'` limits how many. |
| `<b:widget id='Blog1' locked='true' title='Blog Posts' type='Blog' version='2'>` | The widget that shows posts. **Required.** |
| `<b:widget … type='PopularPosts' />`, `Label`, `BlogSearch`, `FollowByEmail`, `HTML`, `Attribution` | Other ready-made boxes. `Attribution` is required ("Powered by Blogger"). |
| `<b:includable id='main' var='top'> … </b:includable>` | The recipe of the widget. |

**D. Logic properties**

| Tag | Meaning |
|---|---|
| `<b:if cond='data:blog.pageType == "item"'> … </b:if>` | "Only when this is true." |
| `<b:elseif cond='data:blog.searchLabel'/>` | "Otherwise, if this is true." |
| `<b:else/>` | "Otherwise." |
| `<b:loop values='data:posts' var='post'> … </b:loop>` | "Repeat for every post." |
| `<b:loop index='i' values='data:posts' var='post'>` | Same, plus a counter `i` (0,1,2…). Used to keep only 5. |
| `<b:include data='post' name='comments'/>` | Blogger's own comment box. |

> In XML the `<` sign inside a property is written `&lt;`. Example: `<b:if cond='data:i &lt; 5'>` = "if i is less than 5".

**E. Value tags**

| Tag | Prints |
|---|---|
| `<data:blog.title/>` | Blog name |
| `<data:blog.pageTitle/>` | Title for the browser tab |
| `data:blog.homepageUrl` | Home address (ends with `/`) |
| `data:blog.pageType` | `item` (post), `index` (home / lists), `static_page`, `archive`, `error_page` |
| `<data:blog.searchLabel/>` | Label of a category page (empty elsewhere) |
| `<data:post.title/>` · `<data:post.body/>` · `<data:post.snippet/>` | Title · full text · short summary |
| `<data:post.timestamp/>` · `<data:post.author/>` | Date · author name |
| `data:post.url` · `data:post.thumbnailUrl` | Post address · main picture address |
| `<b:loop values='data:post.labels' var='label'>` + `<data:label.name/>` + `data:label.url` | The post's labels |

**F. Calculated attributes – `expr:`**

```xml
<a expr:href='data:post.url'>                                   <!-- address changes for every post -->
<img expr:src='data:post.thumbnailUrl' expr:alt='data:post.title'/>
<a expr:href='data:blog.homepageUrl + "#/about"'>               <!-- values can be joined with + -->
```
Rule: **single quotes outside, double quotes inside.**

---

## 5. How one file shows many pages

![Page routing](docs/diagrams/03-page-routing.png)

```
Visitor opens an address
        │
        ▼
data:blog.pageType == "item" ? ── yes ─▶ POST PAGE      (main-image hero, article, author box, "coming soon" media, comments, 1 ad)
        │ no
        ▼
data:blog.searchLabel has a value ? ── yes ─▶ CATEGORY PAGE (…/search/label/News: top-5 slider, cards, 2 ads)
        │ no
        ▼
home address? ── no ─▶ OTHER LISTS (archive / search): simple card list
        │ yes
        ▼
HOME LAYOUT ── address ends with  #/about #/contact #/viral-team #/mail #/terms #/community ?
        │ yes ─▶ the tiny router shows that IN-XML PAGE
        │ no  ─▶ HOME VIEW (globe hero, 5-category slider, latest posts, 2 ads)
```

| Your website page | Where it lives in Blogger | Address |
|---|---|---|
| Home | `<b:else/>` branch, block `data-view='home'` | `yourblog.blogspot.com/` |
| News, Entertainment, Technology, Sports, Lifestyle | `<b:elseif cond='data:blog.searchLabel'/>` branch | `/search/label/News` … |
| Every article | `<b:if cond='data:blog.pageType == "item"'>` branch | the post address |
| About, Contact, Viral Team, Compose mail, Terms, Community | **inside the XML** as `data-view='…'` blocks | `/#/about`, `/#/contact`, `/#/viral-team`, `/#/mail`, `/#/terms`, `/#/community` |

> **Why `#/about` addresses?** These pages live **inside the theme XML** (not as separate Blogger Pages). Blogger can only create real addresses for Pages and Posts, so a tiny script in the XML shows the right block when the address ends with `#/about` etc. Trade-off: Google indexes these pages less well than real Pages. If you later want search-friendly pages, create a blank Blogger Page called "About" and wrap the About block in `<b:if cond='data:blog.url contains "/p/about.html"'>`.

---

## 6. What you replace by what

![HTML to Blogger tags](docs/diagrams/04-html-to-blogger-tags.png)

| In the website HTML you see… | Replace with |
|---|---|
| `<title>Site name</title>` | `<title><data:blog.pageTitle/></title>` |
| Logo link `href="index.html"` | `expr:href='data:blog.homepageUrl'` and the name `<data:blog.title/>` |
| Menu link `href="news/index.html"` | `href='/search/label/News'` |
| Menu link `href="about/index.html"` | `expr:href='data:blog.homepageUrl + "#/about"'` |
| Post title text | `<data:post.title/>` |
| Link to the post `href="../posts/x/index.html"` | `expr:href='data:post.url'` |
| Short summary text | `<data:post.snippet/>` |
| Date text | `<data:post.timestamp/>` |
| Author name | `<data:post.author/>` |
| Picture `src="https://images.unsplash…"` | `expr:src='data:post.thumbnailUrl'` (posts) or your **Blogger image address** (fixed pictures) |
| Whole article text | `<data:post.body/>` |
| Category / tag names | `<b:loop values='data:post.labels' var='label'> <a expr:href='data:label.url'><data:label.name/></a> </b:loop>` |
| Our own comment box | `<b:include data='post' name='comments'/>` |
| Email link `mail/index.html?to=info@…` | `expr:href='data:blog.homepageUrl + "#/mail?to=info@viralson.com"'` |

---

# PHASE A – PREPARE

## Step 1 – Accounts and tools

| You need | Where | Cost |
|---|---|---|
| Google account | google.com | free |
| Blogger | blogger.com (sign in with Google) | free |
| **GitHub account** | github.com → **Sign up** (remember your **username**) | free |
| Text editor | **Notepad++** (Windows) or **VS Code** (any computer). Not Word. | free |
| Mailchimp (later, optional) | mailchimp.com | free plan |

## Step 2 – Make a safe test blog

1. blogger.com → **Create blog** → name it `Viral Son Test`, address `viralson-test` → **Create**.
2. **Settings** (left menu):
   * **Posts → "Maximum posts shown on main page" = 10** (the category sliders need at least 5).
   * **Site feed → "Allow blog feed" = Full** (the search box reads this feed).
   * **Language and formatting →** time zone = yours.
3. Create **at least 6 posts**. Each needs a **picture** and a **label**. Use exactly these labels (spelling and capitals matter): `News`, `Entertainment`, `Technology`, `Sports`, `Lifestyle`.

## Step 3 – Backup (never skip)

1. **Theme** → click the small **▼** next to **Customize** → **Backup** → **Download**.
2. Keep it as `theme-blogger-ORIGINAL.xml`.

To go back any time: **Theme → ▼ → Restore → Upload** that file.

✔ **Checkpoint A:** test blog with 6+ labelled posts with pictures · backup file on your computer · GitHub account ready.

---

# PHASE B – PUT THE CODE ON GITHUB

## Step 4 – Create a public repository and upload the 3 files

1. Sign in to **github.com**. Click the **+** (top right) → **New repository**.
2. **Repository name:** `viralson-theme-assets`. Choose **Public** ✔ (must be public). Tick **Add a README file**. **Create repository.**
3. In your project folder open **`blogger/github-upload/`**. It contains two folders: `css/` and `js/` (3 files in total).
4. On GitHub click **Add file → Upload files**. Drag the **`css`** and **`js`** folders in. Wait for the green ticks. Click **Commit changes**.
5. Open your repo page. You must see the folders `css` and `js`:

   ```
   viralson-theme-assets
   ├── css
   │   └── viralson-theme.css
   └── js
       ├── theme-init.js
       └── viralson-main.js
   ```

## Step 5 – Create release `v1.0.0` and test the links

1. In your repo click **Releases** (right side) → **Create a new release**.
2. **Choose a tag** → type `v1.0.0` → **Create new tag**. Title: `v1.0.0`. Click **Publish release**.
3. Build your three links by replacing the capital words (use *your* username and repo name):

   ```
   https://cdn.jsdelivr.net/gh/YOUR-GITHUB-USERNAME/viralson-theme-assets@v1.0.0/css/viralson-theme.css
   https://cdn.jsdelivr.net/gh/YOUR-GITHUB-USERNAME/viralson-theme-assets@v1.0.0/js/theme-init.js
   https://cdn.jsdelivr.net/gh/YOUR-GITHUB-USERNAME/viralson-theme-assets@v1.0.0/js/viralson-main.js
   ```
4. **Test each link in your browser.** You must see lots of CSS / JavaScript text. If you see "404" or "Couldn't find the file": the username, repo name or version is wrong, or the repo is not public. Fix before going on.
5. Write the three working links in a text file – you will use them in step 8.

> **Why a release tag (`@v1.0.0`)?** A tag is a frozen copy. Visitors always get a stable version, and updating the site later is a clean, 6-step routine (see *Everyday workflows*).

✔ **Checkpoint B:** the 3 links open and show code.

---

# PHASE C – PUT THE IMAGES ON BLOGGER

![Image workflow](docs/diagrams/10-image-workflow.png)

## Step 6 – The Media Library page

1. Blogger → **Pages** → **New page** → title it **Media Library**.
2. Click the **image icon (Insert image)** → **Upload from computer**. Upload `blogger/upload-to-blogger/home-globe.jpg` (and later your other pictures, see `blogger/image-manifest.md`).
3. In the editor switch to **HTML view** (the `<>` icon). Find: `<img … src="https://blogger.googleusercontent.com/img/…/s320/home-globe.jpg" …>`.
4. **Copy the address inside `src="…"`.** Make it big: change `/s320/` into `/s1600/`.
5. Save the page (**Publish** or **Save** – either way, **never delete the page**, because the pictures live with it).
6. Keep a text list: *picture name → address*.

> Blogger stores pictures (not CSS / JavaScript / data files). That is why the code is on GitHub.

✔ **Checkpoint C:** you have the web address of `home-globe.jpg`, and it opens in the browser.

---

# PHASE D – THE XML SHELL

## Step 7 – Create the working file (root + head properties)

1. In the project open **`blogger/`** and copy **`viralson-theme.xml`** (the **complete** file) to a safe place. *(To learn how it is built you can also open `viralson-theme-starter.xml`.)*
2. Open it. Every place you will work is marked **`[STEP 8]`**, **`[STEP 9]`** … (same numbers as this guide).
3. **Root properties** (top) and **head properties** are already correct:

   ```xml
   <html b:version='2' class='v2' expr:dir='data:blog.languageDirection'
         xmlns='http://www.w3.org/1999/xhtml'
         xmlns:b='http://www.google.com/2005/gml/b'
         xmlns:data='http://www.google.com/2005/gml/data'
         xmlns:expr='http://www.google.com/2005/gml/expr'>
   …
   <meta content='width=device-width, initial-scale=1' name='viewport'/>
   <title><data:blog.pageTitle/></title>
   <b:include data='blog' name='all-head-content'/>
   ```
   Do nothing. **Never delete** these lines or `all-head-content`.

### The free "is my file broken?" test (use it all the time)
1. Right-click `viralson-theme.xml` → **Open with Chrome** (or Edge).
2. Text / tree = ✔ fine.
3. **"This page contains the following errors … error on line 87 at column 15"** = ✘ open the file, go to **line 87** (Notepad++ shows the line number at the bottom) and fix that tag.

## Step 8 – Insert the links, the picture variable and the settings

This is the heart of your setup. **Four small edits:**

**8.1 – The design link and the first script (head)**
Find (near the top):

```xml
<link href='https://cdn.jsdelivr.net/gh/YOUR-GITHUB-USERNAME/YOUR-REPO@v1.0.0/css/viralson-theme.css' rel='stylesheet'/>
<script src='https://cdn.jsdelivr.net/gh/YOUR-GITHUB-USERNAME/YOUR-REPO@v1.0.0/js/theme-init.js'>/* theme-init.js */</script>
```
Replace `YOUR-GITHUB-USERNAME`, `YOUR-REPO` (and the version if different) with the words from step 5. *(Use "Find and Replace" – **Ctrl + H** – to change all addresses at once.)*

**8.2 – The picture variable (head, inside `<b:skin>`)**

```xml
<b:skin><![CDATA[
:root {
  --home-globe-image: url('PASTE-THE-BLOGGER-IMAGE-ADDRESS-OF-home-globe.jpg-HERE');
}
]]></b:skin>
```
Paste the `/s1600/` address from step 6 inside the quotes. *This is how a picture hosted on Blogger reaches the CSS file that lives on GitHub.*

**8.3 – The settings block (end of the body)**

```xml
<script>
//<![CDATA[
window.VIRALSON_MAILCHIMP = {
    action: 'PASTE_YOUR_MAILCHIMP_FORM_ACTION_URL_HERE'     // README Part C
};
window.VIRALSON_MAIL = {
    endpoint: '',          // form service address (Formspree …) for the compose-mail page
    googleClientId: '',    // optional: "Verify with Google"
    requireVerified: false
};
//]]>
</script>
```
Your Mailchimp address and mail settings live **here**, so you never need to edit GitHub for them. *(How to get the Mailchimp address: README Part C.)*

**8.4 – The main script (very end of the body)**

```xml
<script src='https://cdn.jsdelivr.net/gh/YOUR-GITHUB-USERNAME/YOUR-REPO@v1.0.0/js/viralson-main.js'>/* viralson-main.js */</script>
```
It holds the menu, search, hero sliders, newsletter popup, Mailchimp, theme alert, compose mail… all in one file.

> **Order matters:** settings block → router → `viralson-main.js` (already in this order in the starter).

✔ **Checkpoint D:** open `viralson-theme.xml` in Chrome (no error). Then do **a first upload** (step 18, takes 2 minutes). The page will look simple: that is normal – the layout blocks come next.

---

# PHASE E – LAYOUT BLOCKS

> ✅ **Already done in the complete file.** Steps 9 to 17 explain what is inside, so that you can understand and change it.

## Step 9 – Loader, search window, popup, header and menu

The starter already contains four HTML blocks (taken from your website, with links converted):

| Block | What it is |
|---|---|
| `page-loader` | The loading screen |
| `search-modal-backdrop` | The search window |
| `newsletter-modal-backdrop` | The newsletter popup |
| `<header>` | Logo, menu, search and theme buttons |

Menu links in the header already use Blogger addresses:

| Menu item | Becomes |
|---|---|
| Home | `expr:href='data:blog.homepageUrl'` |
| News, Entertainment, Technology, Sports, Lifestyle | `href='/search/label/News'` (and so on) |
| Community, About, Contact | `expr:href='data:blog.homepageUrl + "#/about"'` (and so on) |

The **More ▾ dropdown**, the **mobile menu**, the **active menu highlight** and the **search** are done by `viralson-main.js` – nothing to do here. The search now reads **Blogger's own feed**, so make sure Settings → Site feed is **Full** (step 2).

## Step 10 – Hero sliders

All three kinds are in the starter:

**10.1 Home = globe image + 5-category slider.** Plain HTML (5 slides linking to the 5 labels). The globe comes from the variable of step 8.2. Replace the Unsplash picture addresses of the 5 slides with your **Blogger image addresses** when you have them (list: `blogger/image-manifest.md`).

**10.2 Category = the first 5 posts of that label:**

```xml
<b:loop index='i' values='data:posts' var='post'>
  <b:if cond='data:i &lt; 5'>
    <a class='hero-slide' expr:href='data:post.url'>
      <img expr:alt='data:post.title' expr:src='data:post.thumbnailUrl'/>
      …
      <h2 class='hero-slide-title'><data:post.title/></h2>
    </a>
  </b:if>
</b:loop>
```
*Blogger shows the newest posts first. For a "trending" order, mark your best posts with a label `Trending`, or use the Popular Posts widget.*

**10.3 Post = the post's main image only** (no rotation, no buttons):

```xml
<b:if cond='data:post.thumbnailUrl'>
  <section class='post-hero'><div class='container'><figure class='post-hero-frame'>
    <img expr:alt='data:post.title' expr:src='data:post.thumbnailUrl'/>
  </figure></div></section>
</b:if>
```
*Blogger's thumbnail can be small. A bigger copy uses `/s1600/` in the address instead of the small size code (for example `/s72-c/`).*

**The rotation:** `data-interval='3000'` = 3 seconds. The arrows, dots and pause button are done by `viralson-main.js`.

## Step 11 – Home layout

Inside the starter: `<b:else/>` → `<div data-view='home'>` holds the hero, **AD SLOT home-1**, the **Latest Stories** loop and **AD SLOT home-2**.

1. Every `data:post…` tag must be **inside** `<b:loop values='data:posts' var='post'> … </b:loop>`.
2. Make the cards look like the website: copy one `<article class="post-card">` from `index.html` and swap the words using section 6.
3. The newsletter band is added in step 16.

## Step 12 – Category layout (News, Entertainment, Technology, Sports, Lifestyle)

One layout serves all five (in `<b:elseif cond='data:blog.searchLabel'/>`):

1. `<h1><data:blog.searchLabel/></h1>`
2. top-5 slider (step 10.2)
3. **AD SLOT category-1**
4. cards loop
5. **AD SLOT category-2**

To show a different description per category:

```xml
<b:if cond='data:blog.searchLabel == "News"'><p>Stay updated with verified reporting…</p></b:if>
<b:if cond='data:blog.searchLabel == "Sports"'><p>In-depth sports reporting…</p></b:if>
```
The menu links `/search/label/News` must match your labels **exactly**.

## Step 13 – Post layout (your `post-template`)

The starter has a first version. Complete it from `post-template/index.html` (comments marked **`BLOGGER:`** name the tag):

1. Copy these blocks into the `item` branch, between `<b:loop values='data:posts' var='post'>` and `</b:loop>`:
   * breadcrumb (Home › label › title)
   * post header (category, title, summary, meta bar)
   * article body → `<data:post.body/>`
   * tags / share buttons
   * **author box** (name from `<data:post.author/>`; photo, role, bio are typed text)
   * the **"Media integration – Coming soon"** section with **Notify Me When Available**
2. Comments: keep `<b:include data='post' name='comments'/>`. The website's own comment script is **not** used.
3. Make it XML-safe (table in step 15, mini-step 5).

✔ **Checkpoint E:** Chrome XML test passes → upload (step 18) → look at the home page, one category, one post. Fix layout now – it is easier than later.

---

# PHASE F – WIDGETS AND PAGES

## Step 14 – Sidebar widgets

The starter declares four widgets in `<b:section id='sidebar'>`:

| Website sidebar box | Blogger widget |
|---|---|
| Search | `BlogSearch` |
| "Trending" list | `PopularPosts` |
| "Explore Categories" | `Label` |
| "Stay Connected" | `FollowByEmail` |

After upload open **Layout** (left menu): the sidebar appears as boxes. Click **Add a Gadget** for more (HTML/JavaScript, Archive…).

## Step 15 – The pages that live inside the XML

Six pages: **About, Contact, Viral Team, Compose mail, Terms, Community**.

**Repeat these 7 mini-steps for each page** (example: About):

1. Open `about/index.html` in your editor.
2. Copy **everything inside** `<main> … </main>` (not the tags themselves).
3. In `viralson-theme.xml` find `<div data-view='about' hidden='hidden'>` and paste inside it (replace the sample lines).
4. **Fix links** inside the pasted block:

   | Website link | Becomes |
   |---|---|
   | `../author/index.html` | `expr:href='data:blog.homepageUrl + "#/viral-team"'` |
   | `../news/index.html` (etc.) | `href='/search/label/News'` |
   | `../mail/index.html?to=x@y.com` | `expr:href='data:blog.homepageUrl + "#/mail?to=x@y.com"'` |
   | `../terms/index.html` | `expr:href='data:blog.homepageUrl + "#/terms"'` |
   | `../index.html` | `expr:href='data:blog.homepageUrl'` |

5. **Make it XML-safe** (the most common reason Blogger refuses a file):

   | In HTML you may have | In XML write |
   |---|---|
   | `<br>` `<img …>` `<input …>` `<meta …>` | `<br/>` `<img … />` `<input … />` `<meta … />` |
   | `&` | `&amp;` |
   | `&nbsp;` | `&#160;` |
   | `<` as a symbol in text | `&lt;` |
   | `hidden` `novalidate` `required` `checked` | `hidden='hidden'` `novalidate='novalidate'` `required='required'` `checked='checked'` |
   | a `<script>` inside the page | not needed – `viralson-main.js` already contains the page scripts |

6. **Pictures** in the page: replace Unsplash addresses with your Blogger image addresses when ready (`blogger/image-manifest.md`).
7. The menu link already points to `#/about`. **Test:** open `yourblog.blogspot.com/#/about`.

| Page | `data-view` name | Address |
|---|---|---|
| About | `about` | `/#/about` |
| Contact | `contact` | `/#/contact` |
| Viral Team | `viral-team` | `/#/viral-team` |
| Compose mail | `mail` | `/#/mail?to=info@viralson.com` |
| Terms | `terms` | `/#/terms` |
| Community | `community` | `/#/community` |

**Good to know**
* All pages share one document, so two pages must not use the same `id` (for example `id='contactForm'`). If a page misbehaves, search the file for its ids and rename duplicates.
* The page's hero slider (`hero-slider-section`) comes along when you copy the `<main>` content.
* The compose-mail page already understands `#/mail?to=…` (it is built into `viralson-main.js`).

✔ **Checkpoint F1:** each of the six addresses shows its page, and the browser Back button works.

## Step 16 – Newsletter band and footer

1. Footer: already in the starter. Replace the `#` in **"Powered by Colony Core"** with the real web address.
2. **Never delete** this required block:
   ```xml
   <b:section class='footer-attribution' id='footer-attribution' maxwidgets='1' showaddelement='no'>
     <b:widget id='Attribution1' locked='true' title='' type='Attribution' version='2'/>
   </b:section>
   ```
3. Copy the newsletter band (`<section class="mailchimp-band">` in `index.html`) and paste it just above the footer. Its form works through the settings of step 8.3.

## Step 17 – Ad slots

**The complete file already contains all of them:**

| Ad slot | Where |
|---|---|
| Leaderboard | under the header, above the content (every page) |
| Billboard | after the content, above the footer (every page) |
| In-feed | the 2nd card of the home and category lists |
| Sidebar | first box of the sidebar (article pages) |
| In-article | between the article text and the share row |
| Sticky bar | slim bar at the bottom of the screen, with a close **x** |
| Configurable slots `home-1`, `home-2`, `category-1`, `category-2`, `post-1`, `page-1` | invisible until you fill the `VIRALSON_ADS` settings block |

They are **not** Blogger gadgets: they are code inside the theme, so they work immediately. To use **your** AdSense numbers, add the `classic: { … }` line (it is written as a comment inside the settings block at the end of the file) and remove the `//`.

*Optional – the Blogger-gadget way (slots you fill by clicking in Layout):*

1. Open **`blogger/ad-slots-blogger.xml.txt`**. Its CSS is already inside `viralson-theme.css` on GitHub, so you only need the **`<b:section … id='ad-…'/>` lines** (parts 2-5).
2. Paste each next to the matching `AD SLOT` comment in your XML:

   | Comment in the XML | Section to paste |
   |---|---|
   | `AD SLOT home-1`, `home-2` | `ad-home-1`, `ad-home-2` |
   | `AD SLOT category-1`, `category-2` | `ad-category-1`, `ad-category-2` |
   | `AD SLOT post-1` | `ad-post-1` |
   | end of every in-XML page | `ad-page-1` |

3. After uploading: **Layout** → each slot is a box with **Add a Gadget** → **AdSense** or **HTML/JavaScript** → paste your ad code.
4. An empty slot shows nothing.

---

# PHASE G – TEST AND GO LIVE

## Step 18 – Upload the theme

**Option A – paste (easiest)**
1. **Theme** → **▼** next to Customize → **Edit HTML**.
2. Click in the code box → **Ctrl + A** → **Delete**.
3. Open `viralson-theme.xml` → **Ctrl + A** → **Ctrl + C**; back in Blogger → **Ctrl + V**.
4. Click the **disk (Save)** icon.

**Option B – upload the file**
1. **Theme** → **▼** → **Backup / Restore** → **Upload** → choose `viralson-theme.xml`.

If Blogger shows a red error → read it, find it in the picture below, fix, save again.

![Fixing errors](docs/diagrams/06-fix-errors.png)

## Step 19 – Test list (tick every line)

| # | Test | ✔ |
|---|---|---|
| 1 | The look is applied (colours, menu). If it is plain → check the GitHub links (step 5) | ☐ |
| 2 | Home shows the globe hero + the 5-category slider | ☐ |
| 3 | The slider changes every 3 seconds; arrows, dots and pause work | ☐ |
| 4 | Clicking a category slide opens that label page | ☐ |
| 5 | `/search/label/News` shows the title, a top-5 slider, cards. Same for the other 4 | ☐ |
| 6 | A post shows only the main image as hero, then the article | ☐ |
| 7 | The author box, tags and Blogger comment box appear on a post | ☐ |
| 8 | `/#/about`, `/#/contact`, `/#/viral-team`, `/#/mail`, `/#/terms`, `/#/community` open | ☐ |
| 9 | Clicking an email address opens the compose page with **To** filled | ☐ |
| 10 | Laptop: **More ▾** dropdown. Phone: hamburger menu | ☐ |
| 11 | Dark/light theme follows the time; the small alert shows ~7 s on the home page | ☐ |
| 12 | Search finds your posts | ☐ |
| 13 | The newsletter popup opens ~2 seconds after you land on the home page, **every time** (close it, reload: it appears again), and not on other pages | ☐ |
| 14 | Mailchimp: a test email appears in your Mailchimp audience | ☐ |
| 15 | Ad slot: add an HTML gadget "TEST AD" to one slot, see it, remove it | ☐ |
| 16 | The footer shows "Powered by Colony Core" and the Blogger credit | ☐ |
| 17 | Nothing sticks out sideways on a phone | ☐ |

## Step 20 – Go live (after the test blog is perfect)

1. On your **real blog** do **Step 3 (backup)** again.
2. Upload the finished `viralson-theme.xml` (step 18).
3. **Settings → Custom domain** if you own one.
4. **Settings → Search preferences** → write the *Meta description*.
5. Link **AdSense** (if you use it) and fill the ad slots.
6. Connect **Mailchimp** (README Part C) and verify the sending domain.
7. Write your first real posts (picture + label each).

---

# EVERYDAY WORKFLOWS

## W1 – Publish a new post

![Publish a post](docs/diagrams/11-publish-workflow.png)

Nothing in the theme changes: the home list, the category page, the top-5 slider, search and the feed update by themselves.

## W2 – Change the design or a script (update GitHub, then the version number)

![Update workflow](docs/diagrams/09-update-workflow.png)

1. On GitHub open the file (for example `css/viralson-theme.css`) → pencil icon → change → **Commit changes**.
2. **Releases → Draft a new release** → tag `v1.0.1` → **Publish**.
3. In `viralson-theme.xml` change `@v1.0.0` to `@v1.0.1` (**Ctrl + H** replaces all places).
4. **Theme → Edit HTML → Save**. Open the blog and press **Ctrl + F5**.

> Why a new version each time? CDNs remember files. A new tag name is a new address, so every visitor gets the new file at once and you can always return to the old version.

## W3 – Add a new picture

Use the workflow of **Phase C**: upload to the *Media Library* page → copy the `/s1600/` address → paste it where needed.

## W4 – Add or edit a page inside the XML

Repeat the 7 mini-steps of step 15 for that page, add a menu link `#/name`, save the theme.

## W5 – Change the popup timing

In `js/viralson-main.js` (on GitHub) find `POPUP_DELAY_SECONDS` (2 = two seconds) and `SKIP_IF_SUBSCRIBED`, edit, then follow workflow **W2** (new release + new version number).

## W6 – Change Mailchimp / mail settings

Edit the **settings block** (step 8.3) in the theme → Save. No GitHub needed.

---

# TROUBLESHOOTING

| Blogger says / you see | Meaning | Fix |
|---|---|---|
| *"…not well formed…"*, *"element … must be terminated"* | A tag is not closed | `<br>` → `<br/>`; `<img …>` → `<img … />`. Use the line number. |
| *"The entity name must immediately follow the '&'"* | A lone `&` | Write `&amp;` |
| *"Attribute name … Open quote is expected"* | Mixed or missing quotes | `expr:href='data:post.url'` – single quotes outside |
| *"…widget … is required / missing"* | A required widget was deleted | Put back `Blog1` (type `Blog`) and `Attribution1` |
| *"…includable … not found"* | Blogger wants a recipe you did not write | Use **Plan B** below |
| Theme saves but the site looks plain | The CSS link does not work | Open the link in a browser (step 5): fix username / repo / version; the repo must be **public** |
| Menu / slider / search do nothing | `viralson-main.js` did not load | Same: open the link; check it is the **last** script; press Ctrl + F5 |
| Home globe is missing | The picture variable is wrong | Re-check step 8.2: full address, inside the quotes |
| Search finds nothing | Blogger feed is off | Settings → Site feed → **Full** |
| A `<data:post.…/>` tag prints nothing | It is outside the `<b:loop … var='post'>` | Move it inside |
| Category page empty | Label text differs | Match the label in the post and in the menu exactly |
| Slider shows 1 slide only | "Posts shown on main page" is low | Settings → Posts → 10 |
| `#/about` shows the home page | `data-view='about'` or the router is missing | Check step 15 and the router script |
| Your change on GitHub does not appear | The CDN remembers old files | Create a new release tag and change the version (workflow W2) |
| You are stuck | – | **Theme → ▼ → Restore → upload your step-3 backup** and restart from your last working copy |

**Plan B (safest way, if Blogger complains about the Blog widget):**
1. Open your **step-3 backup** in the editor.
2. Find `<b:widget id='Blog1' … type='Blog' …>` … `</b:widget>`. Keep **all of it**.
3. Inside it, replace **only** the inside of `<b:includable id='main' var='top'>` with the starter's `main` content (the `<b:if>` block).
4. Add the head links, settings, header, footer and scripts around it, as in the starter.

---

## Appendix A – Which project file goes where

| Project file / folder | Goes to | Step |
|---|---|---|
| `blogger/github-upload/css/viralson-theme.css` | **GitHub** | 4 |
| `blogger/github-upload/js/theme-init.js`, `viralson-main.js` | **GitHub** | 4 |
| `blogger/upload-to-blogger/home-globe.jpg` | **Blogger** Media Library page | 6 |
| `blogger/image-manifest.md` (list of all pictures) | **Blogger** Media Library page | 6, 10, 15 |
| `blogger/viralson-theme.xml` (**complete**) | **your theme: upload it** | 7-18 |
| `blogger/viralson-theme-starter.xml` | learning skeleton | – |
| `index.html` → hero, band; `post-template/index.html` | pasted into the XML | 10-16 |
| `about/ contact/ author/ mail/ terms/ community/` `index.html` | `data-view` blocks | 15 |
| `blogger/ad-slots-blogger.xml.txt` | ad slot sections | 17 |
| `assets/` (the website's own CSS/JS/data) | **not used** on Blogger (replaced by the GitHub files) | – |
| `assets/data/authors.json` | reference only (author names / links) | 13, 15 |

## Appendix B – What is inside the GitHub files

| File | Contains |
|---|---|
| `css/viralson-theme.css` | icons + main design + all page styles (one file). The home globe reads `--home-globe-image`. |
| `js/theme-init.js` | automatic day / night theme (must run first) |
| `js/viralson-main.js` | page loader · header + search (Blogger feed) · active menu link · **More ▾** menu · footer year · newsletter popup · Mailchimp (settings from the theme) · hero sliders · theme alert · "coming soon" media + Notify Me · contact · terms · compose mail · button actions. Every part is protected, so one problem never stops the others. |

## Appendix C – The 8 golden rules of Blogger XML

1. **Everything is closed:** `<tag></tag>` or `<tag/>`. Scripts: `<script src='…'>/* */</script>`.
2. **`&` is written `&amp;`**, and a `<` symbol in text is `&lt;`.
3. **CSS** inside `<b:skin><![CDATA[ … ]]></b:skin>` (here only the picture variable) or loaded from GitHub.
4. **Inline JavaScript** only inside `//<![CDATA[ … //]]>`.
5. **Blogger attributes use single quotes:** `expr:href='data:post.url'`.
6. **Code on GitHub (public repo, through jsDelivr, with a release tag). Pictures on Blogger.**
7. **Never delete** `all-head-content`, the `Blog1` widget and the `Attribution1` widget.
8. **Change one thing, upload, test.** Small steps are easy to fix.

## Appendix D – Questions

**Do I lose my posts if the theme fails?** No. A theme only changes the look. Your backup restores the old one.

**Can I edit later?** Yes: Theme → Edit HTML. Keep the latest working `viralson-theme.xml` on your computer.

**Is jsDelivr safe and free?** It is a free public CDN for open-source GitHub files. Because your repo is public, anyone can read the code – never put passwords, API keys or private data in it. (Your Mailchimp address in the theme is a public form address, which is fine.)

**What if GitHub or jsDelivr is down?** The page still shows but looks plain until it returns. That is the price of external hosting.

**Where is the rest of the documentation?** `README.md` (features, Mailchimp, ads, mail composer, hero sliders), this file (Blogger conversion), `blogger/image-manifest.md` (picture list), `blogger/ad-slots-blogger.xml.txt` (ad slots).
