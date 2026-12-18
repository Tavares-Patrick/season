# Season — Interactive Season Explorer

A React and TypeScript application that identifies the season associated with a selected calendar date and presents the result through an interactive visual interface. The project demonstrates date-based business logic, component composition, controlled inputs and state-driven visual changes using Material UI and Vite.

## Features

- Date selection using a calendar input.
- Approximate identification of the current and next season in the Southern Hemisphere.
- Calendar-day countdown to the next seasonal transition.
- Interactive gallery for spring, summer, autumn and winter.
- Dynamic full-page background images and selected-season highlights.
- Responsive gallery with Material UI grid breakpoints.
- Clear action to reset the date and visual selection.

The interface is currently in Brazilian Portuguese.

## Tech stack

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based UI and state management |
| TypeScript | Typed data models and component props |
| Vite 7 | Development server and production build |
| Material UI 7 | Layout, form inputs, cards and responsive grid |
| date-fns | ISO date parsing and calendar-day calculations |
| CSS Modules | Component-level styling |
| ESLint | Static code analysis |

## Getting started

Install a Node.js version compatible with Vite 7 and npm, then run:

```bash
git clone https://github.com/Tavares-Patrick/season.git
cd season
npm ci
npm run dev
```

Open the local URL displayed by Vite (typically http://localhost:5173). Enter a date and select **Mostrar** to calculate the season, or select a gallery image to explore its visuals.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Architecture

```text
src/
├── App.tsx
├── components/
│   ├── DateForm/
│   ├── SeasonGallerty/
│   └── SeasonInfo/
└── utils/
    ├── seasons.ts
    └── descriptions.ts
public/
└── images/
```

The application stores the date and selected-season information in React state. A dedicated season utility uses date boundaries and calendar-day differences to derive the result, while the form, image gallery and information panel handle presentation and interactions independently.

## Current limitations and future improvements

- The season calculation uses fixed approximate Southern Hemisphere dates, not dynamically calculated astronomical equinoxes or solstices.
- Manual gallery selection currently uses placeholder transition data when a date is selected; the date calculation is the source for the countdown.
- Connect the existing season descriptions to the information panel.
- Improve keyboard interaction for the gallery and add tests for date boundaries and year transitions.
- Add verified screenshots and a live demo link.

## Author

**Patrick Tavares** — Front-End Developer

[GitHub](https://github.com/Tavares-Patrick) · [LinkedIn](https://www.linkedin.com/in/patrick-tavares-62046a160/) · [Portfolio / TwoT](https://twot.com.br/)
