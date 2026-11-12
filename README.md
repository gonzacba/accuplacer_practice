# ACCUPLACER Practice Room

A study app for the ACCUPLACER retest: 20 lessons, a timed 14-day plan, and practice tests for Writing, Reading and Math (QAS).
Her progress is saved on her device, and every test result is sent to a Google Sheet that only the parent can open.

## 1. Create the Google Sheet (about 5 minutes)

1. Go to [sheets.new](https://sheets.new) and name the sheet **ACCUPLACER results**.
2. Click **Extensions → Apps Script**. Delete the code that's there.
3. Paste in everything from `google-apps-script.js` (in this repository) and click **Save**.
4. In the function menu at the top, choose **setup** and click **Run**. Approve the permissions when Google asks
   (choose your account → *Advanced* → *Go to project* → *Allow*). This creates the tabs **Attempts**, **Answers** and **Activity**.
5. Click **Deploy → New deployment**. Click the gear icon, choose **Web app**, and set:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
6. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).

## 2. Connect the app to the sheet

Open `config.js` and paste the URL between the quotes:

```js
window.APP_CONFIG = {
  sheetUrl: "https://script.google.com/macros/s/XXXXXXXX/exec"
};
```

## 3. Publish on GitHub Pages

1. On GitHub, click **New repository**. Name it, for example, `accuplacer-practice`, choose **Public**, and click **Create repository**.
2. Click **uploading an existing file** and drag in `index.html`, `lessons.js`, `config.js`, `google-apps-script.js` and `README.md`. Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Branch*, pick **main** and **/(root)**, then **Save**.
4. After about a minute, the page shows your link: `https://YOUR-USERNAME.github.io/accuplacer-practice/`. Send that link to her.

## What you'll see in the sheet

| Tab | One row per |
| --- | --- |
| Attempts | finished test or drill: score, time, skills |
| Answers | question she answered: her choice, the right answer, seconds spent |
| Activity | lesson studied or plan day checked off |

In Google Sheets, **File → Download** saves any tab as Excel or CSV.

## Good to know

- The repository is public, so anyone with the link can use the practice app. Her results are only in your Google Sheet, which stays private.
- If she's offline when she finishes a test, the result waits on her device and sends the next time the app is open with internet.
- Her progress screens use the data on her device. If she switches phones or clears her browser, the app starts fresh there, but everything already sent stays in your sheet.
