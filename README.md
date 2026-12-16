# Mabuchi Care

Mabuchi Care is a visual, interactive web prototype for integrated support of people using the **Gyro Glove**, a glove intended to assist with tremor stabilization and everyday independence.

The interface brings together patient information, medications, glove sessions, daily-activity assessments, authorized caregivers, reports, notifications, and privacy settings.

> **Important:** This repository contains a front-end prototype. Accounts, patient records, measurements, sessions, connections, and reports are fictional or simulated. The application does not diagnose, recommend treatment, or replace professional medical care.

## Features

- Dashboard with glove usage, estimated tremor reduction, frequency, independence, trends, and daily activity summaries.
- Patient and medical profiles, including reported symptoms, mobility, and the Hoehn & Yahr scale.
- Medication schedules and simulated dose recording.
- Tremor monitoring views prepared for future sensor integration.
- Daily-activity assessments for eating, writing, holding a cup, using cutlery, dressing, and personal hygiene.
- Caregiver access and permission-management screens.
- Report previews, consent history, notifications, and a global search palette.
- Guided onboarding, safety reminders, responsive layouts, and accessibility preferences.
- English and Japanese user-interface language options.

## Languages

The main application supports **English** and **Japanese (日本語)**. The language can be selected on the sign-in screen, in the application header, or in preferences. The selection is saved in browser `localStorage`.

Translations are stored in:

```text
bundles/
├── en.json
└── ja.json
```

Each bundle includes `labels` for visible text and `ariaLabels` for accessible names. English is the source language; the Japanese bundle provides translations for the application labels, dynamic messages, and accessible names.

The separate `simulation/` directory contains the Gyro Glove 3D tremor simulation and is not part of the main application's localization bundle.

## 3D Tremor Simulation

The simulation is a standalone, interactive 3D comparison of two hands:

- A beige hand with visible tremor and no glove.
- A dark-gray hand with simulated glove stabilization and partially exposed finger tips.

Use the **Tremor intensity** slider to adjust the input from 1 to 10, and use **Pause animation** to stop or resume the movement. The page shows live angle readouts and derived peak-angle calculations, and includes the mathematical model used for the animation.

The model combines three sinusoidal tremor components (2.3, 4.2, and 6.8 Hz). Its illustrative peak-angle calculations are:

```text
I  = slider value / 10
A₀ = 1.50° × I
A₁ = 0.20 × A₀
ΔA = A₀ − A₁
```

This represents 80% simulated attenuation. These values and the animation are illustrative only; they are not measured Gyro Glove performance, clinical data, or a physiological tremor prediction.

### Access the simulation

- **From the project:** open [`simulation/index.html`](./simulation/index.html).
- **Using a local server:** start the server from the project root using the instructions below, then visit `http://localhost:5500/simulation/`.

The simulation is separate from the main application and is not linked from its navigation. It is not currently available at the published GitHub Pages URL; use one of the local options above to run it.

## Run locally

Open `index.html` in a modern browser, or use a local server to allow language bundles to load correctly.

With Python:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Project structure

```text
Projeto/
├── bundles/
│   ├── en.json
│   └── ja.json
├── simulation/
│   └── index.html
├── index.html
├── script.js
├── styles.css
├── LICENSE
└── README.md
```

- `index.html`: application screens and interface structure.
- `styles.css`: visual design, themes, and responsive layout.
- `script.js`: navigation, forms, modals, localization, and interactions.
- `bundles/en.json`: English source labels.
- `bundles/ja.json`: Japanese translations.
- `simulation/`: standalone 3D tremor simulation.

## Limitations and privacy

The prototype has no backend authentication, clinical database, real Gyro Glove connection, actual sensor measurements, real PDF export, or live sharing. Demonstration data is not persisted as medical records.

Any production deployment handling health information would require explicit consent, revocable and granular access controls, secure authentication, audit trails, encryption, data minimization, and compliance with applicable privacy and health regulations. Observational data must not be presented as an automatic diagnosis.

## Live demo

https://johnvictorcouto.github.io/Mabuchi-Care/

## License

This project is distributed under the [MIT License](./LICENSE).
