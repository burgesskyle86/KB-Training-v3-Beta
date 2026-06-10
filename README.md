# KB Training PWA

A simple phone-friendly kettlebell training tracker for:

- Strength Day
- Athletic Day
- Growth Day

## How to publish on GitHub Pages

1. Create a new GitHub repository.
   Recommended name: `kb-training`

2. Upload these files:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `manifest.json`
   - `README.md`

3. In GitHub, open the repository.

4. Go to:
   Settings > Pages

5. Under "Build and deployment":
   - Source: Deploy from a branch
   - Branch: main
   - Folder: /root

6. Save.

7. GitHub will give you a site link like:
   `https://YOUR-USERNAME.github.io/kb-training/`

8. Open that link on your iPhone in Safari.

9. Tap Share > Add to Home Screen.

## Notes

Workout history is saved in your browser using localStorage.

That means:
- It stays on the device/browser where you log it.
- It does not require an account.
- Clearing Safari website data may erase the saved history.

Future feature ideas:
- Rest timer
- Export to CSV
- Bodyweight tracker
- Ruck/walk tracker
- Exercise editing
