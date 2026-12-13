# React Users Directory

A multi-page React app that loads users from a public API, lets you search them, view each user's details and save favorites. Built while learning React.

## Features

- Users list loaded from an API, with loading and error states and a Retry button
- Search users by name
- User detail page (`/users/:id`)
- Add and remove favorites; favorites are saved in the browser (localStorage)
- Light and dark theme
- To-do list page (add, delete, mark as done, counts, saved in localStorage)
- Navigation with active link highlight and a "Page not found" page

## Tech used

- React (Vite)
- React Router
- Context API (theme and favorites)
- Custom hook (`useUsers`)
- Bootstrap 5
- Data from [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

## Pages

| Path | Page |
| --- | --- |
| `/` | Home |
| `/todo` | To-do list |
| `/users` | Users list with search |
| `/users/:id` | User details |
| `/favorites` | Favorite users |

## How to run

1. Clone this repository
2. Install the dependencies

   ```bash
   npm install
   ```

3. Start the development server

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (usually `http://localhost:5173`)

To create a production build:

```bash
npm run build
```

## What I learned

- Components, props and state (`useState`)
- Side effects and data fetching with `useEffect`
- Routing with React Router (`NavLink`, `useParams`, dynamic routes)
- Sharing state with the Context API
- Reusing logic with a custom hook
- Saving data with localStorage


