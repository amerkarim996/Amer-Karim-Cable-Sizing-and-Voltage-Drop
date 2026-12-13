# Amer Karim — Cable Sizing and Voltage Drop (مقطع الكابل وهبوط الجهد)

An Arabic practical-electricity page: how much voltage a run of cable loses before the current reaches the load, which standard cross-section keeps that loss inside a limit, and how far a cable of a given size can run. Resistivity and Wires computes the resistance of a wire; choosing a cable for a load and a run is a separate decision, which was the gap.

Live page: https://amerkarim996.github.io/Amer-Karim-Cable-Sizing-and-Voltage-Drop/

## What it does

**Card 1 — the drop on a run.** A two-core cable carries the current out and back, so the length of conductor is twice the run:

    R = ρ × 2L / A        ΔV = I R        drop % = ΔV / V        lost power = I² R

The page reports the cable resistance, the drop in volts, its percentage of the supply and the power wasted as heat. The default 20 A through 2.5 mm² over 30 m at 230 V with copper at 0.0175 Ω·mm²/m gives 0.42 Ω, 8.4 V, 3.65 % and 168 W lost in the cable.

**Card 2 — the cross-section for an allowed drop.** With p the allowed percentage,

    R_max = (p / 100) × V / I        A_min = ρ × 2L / R_max

The page reports the smallest area that meets the limit and then the next standard size up from 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95 and 120 mm², with the drop and percentage that size actually gives. The default 20 A over 30 m at 3 % of 230 V needs 3.04 mm², so it picks 4 mm², which gives 5.25 V and 2.28 %.

**Card 3 — the longest run for a cable you have.** Rearranged,

    L_max = (p / 100) × V × A / (ρ × 2I)

The page reports the maximum length, the drop allowed at that length and the cable resistance there. The default 4 mm² at 20 A and 3 % runs 39.43 m.

## Refusals (all in Arabic)

- A current, area, length, supply voltage or resistivity of zero or less, in any card.
- An allowed drop of 100 % or more, which would mean the load gets nothing.
- A required area larger than the biggest standard size in the table, so the page says so instead of inventing a cable.
- Anything that is not a number.

## Limits

- The cable is a single-phase two-core run and the current is taken as the design current; no diversity factor, no grouping factor, no ambient-temperature derating.
- The table is the common metric sizes only. It is not any one country's regulation, and it says nothing about the current-carrying capacity of each size, only about the voltage drop.
- Reactance is ignored, which is fine for the sizes and lengths here and would not be for large industrial feeders.
- Resistivity is an input, so copper at 0.0175 and aluminium at 0.028 are both available, but the page does not correct for conductor temperature.
- The drop is computed for a resistive load at unity power factor. A motor load at a lower power factor would drop more.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.