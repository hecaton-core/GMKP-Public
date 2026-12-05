# 💋 GMKP — Good Morning Kiss Provider

*A little web app. A lot of affection. Absolutely unnecessary levels of cuteness.*

## ❤️ What's GMKP?

**Good Morning Kiss Provider (GMKP)** is a lightweight, customizable web application designed to deliver a daily dose of affection to someone special.

The concept is simple:

1. Your favorite person opens the app.
2. They press a button.
3. They receive a sweet, randomly selected message.
4. They keep pressing because apparently, love is addictive.

Inspired by the Pavlovian principle, GMKP provides an endless supply of virtual kisses while allowing its creator to peacefully work, study, or play video games.

A modest contribution to world peace. 🌍

Originally created as a personal romantic surprise, GMKP is now available as a customizable template for anyone who wants to make someone smile.

## ✨ Features

- 💌 Customizable affectionate messages.
- 🎲 Random message selection without repetition until the current cycle is complete.
- 🎁 A customizable surprise at the end of each message cycle.
- ❤️ A secret love letter unlocked after a configurable number of clicks.
- 🔓 The ability to reopen the secret letter after unlocking it.
- 💾 Local progress saved in the browser using `localStorage`.
- 🌸 Floating emoji animations.
- 📱 Responsive design for desktop and mobile.
- ⚙️ Centralized configuration in `config.js`.
- 🚀 Static hosting: no database, backend, or PHP required.

## 🛠️ Technology

GMKP is built with:

- HTML5
- CSS3
- Vanilla JavaScript

No frameworks. No external dependencies. No complicated installation.

Just love and a little JavaScript.

## ⚙️ Make It Yours

All the main personalization settings are located in **`config.js`**.

You can customize:

| Setting | What it controls |
|---|---|
| `identity` | Recipient's name, sender's name, and location |
| `appearance` | Main interface texts |
| `messages` | The affectionate messages displayed by the button |
| `cycleGift` | The reward displayed after a full message cycle |
| `secretGift` | The secret letter, its content, and unlock threshold |
| `storage.namespace` | The browser storage identifier |

### Example

```javascript
identity: {
    recipient: "Princess Peach",
    sender: "Mario",
    origin: "the Mushroom Kingdom"
}
```

Some messages can use placeholders such as `{recipient}`, `{sender}`, and `{origin}`.

For example:

```javascript
"Good morning, {recipient}! ❤️"
```

The application automatically replaces the placeholders with your configured values.

**Important:** Keep the JavaScript syntax intact, including commas, quotation marks, and brackets.

## 💻 Run Locally

1. Download or clone this repository.
2. Open the project folder.
3. Edit `config.js` with your own messages and settings.
4. Open `index.html` in your browser.

That's it!

For a more consistent development environment, you can also use a local HTTP server, such as VS Code Live Server.

## 🌐 Publish Your Own Version with GitHub Pages

You can host GMKP for free using GitHub Pages.

1. Create your own repository from this template using **Use this template**, or fork the project.
2. Open your repository and customize `config.js`.
3. Commit your changes.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select the `main` branch and `/ (root)` folder, then save.
7. Wait for GitHub Pages to publish your website.

Your application will typically be available at:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

You can now share the link with your favorite person. 💕

**Privacy reminder:** GitHub Pages publishes your application files publicly. Do not include passwords, secrets, or personal messages you do not want others to read.

## 💾 How Progress Is Saved

GMKP uses your browser's `localStorage` to remember the number of kisses and whether the secret letter has been unlocked.

Progress is local to the browser and website origin. It is not synchronized between devices.

Clearing browser storage, using another browser, or changing the storage namespace may reset the visible progress.

## 🧪 Testing Tips

Before sharing your application:

- Check that messages appear without repetition during each cycle.
- Verify that the regular gift appears at the end of a cycle.
- Temporarily lower the secret letter's unlock threshold to test it.
- Confirm that the secret letter takes priority if both rewards are triggered on the same click.
- Reload the page and verify that the unlocked letter remains accessible.
- Restore your intended unlock threshold before publishing.

## 🔧 Troubleshooting

**My personalized texts are not appearing.**

Check the browser console for JavaScript errors. A missing comma or quotation mark in `config.js` can prevent the application from loading correctly.

**My changes are not visible online.**

Make sure your modifications have been committed and that GitHub Pages has finished deploying. Refresh the page, bypassing the browser cache if necessary.

**My click counter has reset.**

Check whether you changed the storage namespace, browser, or website address, or cleared your browser data.

## 📜 License

Distributed under the MIT License. See the `LICENSE` file for details.

You are free to use, modify, and share this project under the terms of that license.

## 👨‍💻 About This Project

GMKP started as a spontaneous personal project: one romantic idea, one evening of coding, and a small surprise waiting for someone on the other side of the world.

It has since evolved into a reusable, configurable application.

Sometimes, the best projects don't start with a business plan.

Sometimes, they start with someone you want to make smile. ❤️

---

*Made with ❤️, JavaScript, and a questionable understanding of behavioral psychology.*

**Marry the dev — optional, but recommended.** 💍