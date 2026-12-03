# COBALT INTERFEROMETER

An HTML5 Canvas 2D wave-routing puzzle game set in the **Deep-Crust Lab (Project G1340)**. Align cobalt-alloy wave-splitters and mirrors, cancel destructive ripple waves head-on, and guide stabilized energy through narrow mine channels into the Target Core.

## Gameplay & Mechanics

- **Cobalt Source (`S`)**: Emits an electric-blue stable wave.
- **Wave-Splitter**: Splits an incoming wave into three branches (straight, 90° left, and 90° right).
- **Mirrors (`/` and `\`)**: Reflect incoming waves by 90°.
- **Destructive Ripples (`R`)**: Emit crimson interference waves. Route a stable branch head-on into an opposing ripple wave to trigger an **Exact Cancellation**, which awards **+250 pts** and **refunds +1 move**.
- **Target Core (`T`)**: Once all destructive ripples are cancelled, route a stable wave through the narrow channel (`C`) into the Target Core before your move budget runs out.
- **Magnetic Ore Tremors**: In deeper sectors, periodic tremors shift a random movable component by 1 tile.

## Controls

| Input | Action |
| --- | --- |
| **Click** | Select a component / move to an adjacent highlighted tile |
| **Arrow Keys / WASD** | Shift the selected component |
| **Tab** | Cycle through movable components |
| **R** | Restart current level |
| **ESC** | Pause / Resume |
| **Touch & Drag** | Select and slide components on mobile devices |

## Running Locally

Open `index.html` directly in any modern web browser, or serve the directory with a static file server:

```bash
npx serve .
```
