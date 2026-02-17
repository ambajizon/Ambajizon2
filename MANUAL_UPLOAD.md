# Manual Upload to GitHub (No Git Installed)

Since you do not have Git installed, you can upload your code manually via the browser.

## Steps
1.  **Prepare your files**:
    - Delete `node_modules` folder (it is huge and should not be uploaded).
    - Delete `dist` folder (it is generated on build).
    - **Do NOT** upload `.env` (it contains secrets).

2.  **Go to GitHub**:
    - Open [https://github.com/ambajizon/Ambajizon2](https://github.com/ambajizon/Ambajizon2)
    - If the repo is empty, look for the link **"uploading an existing file"**.
    - If not empty, click **Add file** > **Upload files**.

3.  **Drag and Drop**:
    - Drag all files and folders (src, prisma, package.json, etc.) into the browser window.
    - **Wait** for the upload to finish (this might take a while for many small files).

4.  **Commit**:
    - Add a message like "Initial upload".
    - Click **Commit changes**.

## Warning
- This method is **not recommended** for ongoing development.
- It is tedious to upload changes file-by-file later.
- We strongly suggest installing Git eventually.
