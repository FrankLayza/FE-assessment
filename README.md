# BrightPath Student Management Dashboard

A responsive student management dashboard built for the frontend developer practical assessment. School administrators can review school statistics, browse classes, inspect class rosters, search enrolled students, view student records, enroll existing students, and remove students from a class.

## Setup

### Requirements

- Node.js 18 or newer
- npm

### Install and run

```bash
git clone https://github.com/FrankLayza/FE-assessment.git
cd FE-assessment
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

Production commands:

```bash
npm run build
npm start
```

## Technologies

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS
- Axios for HTTP requests
- TanStack Query for server-state fetching, caching, invalidation, and mutations
- MSW (Mock Service Worker) for the local browser API
- Base UI and shadcn/ui components
- Lucide icons

## Implementation

The application uses a small, typed data layer rather than importing mock data into UI components.

- `src/lib/api.ts` contains the Axios client and typed API functions.
- `src/hooks/` contains React Query hooks and query keys for classes, students, rosters, enrollment, and removal.
- `src/mocks/` contains the local MSW handlers and mock data.
- `src/components/layout/` contains the responsive application shell and sidebar.
- `src/components/classes/` contains reusable class enrollment and removal dialogs.
- App Router routes provide dedicated URLs for classes, class details, students, and student details.

The selected class is represented by the URL, for example `/classes/CLS-003`. Student search is debounced and sent to the selected-class API endpoint as a `search` query parameter. The mock API performs server-side matching against both the student's full name and student ID.

React Query handles loading, error, retry, caching, and invalidation states. Successful enrollment and removal invalidate the relevant class and roster queries so the UI reflects the updated membership immediately.

## Completed Features

- Dashboard overview with total students, active students, classes, and class access.
- Responsive desktop and mobile navigation sidebar.
- Classes directory with class IDs and enrollment counts.
- Class details page with roster, gender, age, status, and enrollment count.
- Debounced server-side student search by name or student ID.
- Clear loading, error, empty, and no-search-results states.
- Dedicated student details pages with direct URL access, including `/students/:studentId`.
- Enrollment dialog for adding existing students to a class.
- Duplicate enrollment prevention and API error feedback.
- Removal confirmation dialog with disabled/loading states.
- Plain full-screen 404 page outside the application shell.
- Accessible labels, focus styles, keyboard-friendly controls, and responsive roster layouts.

## API

The local mock API exposes these endpoints through Axios:

```text
GET    /api/classes
GET    /api/classes/:classId
GET    /api/classes/:classId/students?search=value
GET    /api/students
GET    /api/students/:studentId
POST   /api/classes/:classId/students
DELETE /api/classes/:classId/students/:studentId
```

MSW starts in the browser before the application shell renders. The worker is kept as a browser singleton so Fast Refresh does not create competing network interceptors.

## Assumptions

- Class membership is represented by the `studentIds` array on each class record.
- Removing a student removes class membership only; it does not delete the student record.
- A student can exist in the global student directory while not being enrolled in the currently selected class.
- The mock API is the source of truth for all displayed data. No application data is hardcoded in page components.

## Limitations

- Data is stored in memory by the mock API and resets when the development session or page environment is restarted.
- There is no authentication or role-management flow because it is outside the assessment scope.
- Pagination is not implemented because the provided dataset is small.
- The API is local and is not intended for production use.

## Further Improvements

With additional development time, I would add pagination and richer API filtering, persist the selected class between related views, add automated component and end-to-end tests, improve optimistic mutation feedback, and connect the typed data layer to a production backend.

## Validation

Run the following before submission:

```bash
npm run lint
npm run build
```
