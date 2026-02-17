
## Deployment on Server

1.  **Clone Repository**
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
    *(This will automatically run `npx prisma generate` via postinstall script)*

3.  **Configure Environment**:
    Create `.env` from `.env.example`:
    ```bash
    cp .env.example .env
    ```
    Populate `DATABASE_URL` (Pooler) and `DIRECT_DATABASE_URL` (Direct).

4.  **Run Migrations**:
    ```bash
    npm run migrate:deploy
    ```

5.  **Build Application**:
    ```bash
    npm run build
    ```

6.  **Start Production Server**:
    ```bash
    npm run start:prod
    ```

## Alternative: Deployment without Git (FTP/SCP)

If you cannot use `git clone` on the server:

1.  **On Local Machine**:
    - Compress your project folder into `ambajizon2.zip`.
    - **Exclude** `node_modules` and `dist`.

2.  **Upload to Server**:
    - Use FileZilla, WinSCP, or `scp` to copy the zip file to your server.

3.  **On Server**:
    - Unzip the file: `unzip ambajizon2.zip`
    - Go into the folder: `cd ambajizon2`
    - Continue from **Step 2 (Install Dependencies)** above.

