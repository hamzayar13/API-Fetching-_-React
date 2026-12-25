# API Fetching

Sign in, then read, add, edit and delete posts through an external API.

## Run it

```bash
git clone https://github.com/hamzayar13/API-Fetching-_-React.git
cd API-Fetching-_-React
npm install
npm run dev
```

Vite prints the local address, usually http://localhost:5173. `npm run build` makes a production build and `npm run lint` checks the code.

## How it works

- Sign-in and sign-up use Firebase Authentication with email and password.
- Posts come from [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free test API that accepts changes but does not store them, so they reset on reload.
- Shared state lives in a reducer and React context (`src/store`). The interface uses React Bootstrap.
- To use your own Firebase project, replace the config in `src/firebase.js`. A Firebase web API key identifies the project and is not a secret: access is controlled by your Firebase security rules and authorised domains.
- The sign-up form checks the name, CNIC, phone and date of birth fields in the browser only. They are never sent or saved, so use made-up values.
