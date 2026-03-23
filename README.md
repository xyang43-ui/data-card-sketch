# DATA CARD: Standalone Card-style Sensor Device

> **Standalone Viewfinder & Interaction Postcard**
> A complete, self-contained digital artifact that captures and deconstructs reality into a lo-fi voxel aesthetic in real-time.

## 1. Overview
The **Data Card** is a standalone, handheld interaction device that combines a camera, microphone, and a high-resolution TFT display into a single, thin **Postcard Scale** unit. Unlike external systems, it performs all data processing on-board, transforming the environment into a pixelated digital "window" without requiring a computer.

---

## 2. The Core Questions (Sketch Requirements)

### What is it?
A portable "closed-loop" interaction cycles that functions as a digital viewfinder. It renders the world as a stream of deconstructed lo-fi voxels.

### Why does it exist?
To explore the concept of a "technological artifact" that functions independently. It addresses **Divergent Thinking** by providing a complete, self-contained alternative to tethered installations, focusing on the device as an independent creative object.

### Where does it live?
**Handheld/Portable**. Its postcard-sized footprint makes it a mobile tool for exploring different environments—from urban spaces to private interiors.

### When does it operate?
**Instantly**. It operates from the moment it is powered on, providing a continuous, real-time feed of the deconstructed environment influenced by ambient sound.

---

## 3. Physicality & Materials

- **Scale:** **Postcard Scale (approx. 120mm x 80mm x 15mm)**. Slim enough to be carried easily, yet substantial in weight.
- **Materials:**
  - **Chassis:** Layered **FR4 (PCB Material)** or Laser-cut Plywood for a raw, "digital-physical" look.
  - **Panels:** Brushed **Aluminum** or Matte Black **Acrylic**.
  - **Screen Cover:** **Tempered Glass** flush-mounted to the casing.
  - **Accents:** Visible **Copper traces** and silk-screened technical graphics.

---

## 4. Technical Line Drawing (ASCII Concept)

### Front View (Input Side)
```text
 _________________________________________
|                                         |
|   [ SILKSCREEN GRAPHICS / TRACES ]      |
|                                         |
|                ( O ) <--- CAM LENS      |
|                                         |
|                                         |
|    ( ) <--- MIC HOLE                    |
|_________________________________________|
```

### Back View (Output Side)
```text
 _________________________________________
|  _____________________________________  |
| |                                     | |
| |                                     | |
| |        [ TFT COLOR SCREEN ]         | |
| |                                     | |
| |        Pixel/Voxel Rendering        | |
| |_____________________________________| |
|                                         |
|  [ POWER ] [ MODE ] [ RESET ] <--- BTNS |
|_________________________________________|
```

---

## 5. Physical Layering & Assembly

The device is built as a 5-layer "sandwich":
1. **Front Panel:** Protects the lens and microphone.
2. **Spacer Layer 1:** Components and internal wiring.
3. **Core Layer:** MCU (ESP32-S3), battery, and power management.
4. **Spacer Layer 2:** Structural support for the display cable.
5. **Back Panel:** Houses the screen and tactile user buttons.

---

## 6. Implementation Plan

### Phase 1: Conceptualization & Sketch (✅ Complete)
- [x] Defined core questions and Divergent Thinking strategy.
- [x] Generated Front-Back technical line drawings.
- [x] Detailed the 5-layer internal assembly stack.

### Phase 2: Standalone Firmware (Upcoming)
- [ ] ESP32-S3 camera-to-TFT pipeline optimization.
- [ ] Development of the lo-fi voxel deconstruction algorithm.
- [ ] Audio-to-visual modulation (Pixel Jitter logic).

---

## 7. Interactive Simulation
The `index.html` file features a **p5.js** simulation of the Data Card's "Voxel Brain":
1. Open the published GitHub Pages link.
2. Observe the **Lo-Fi Pixel Art** rendering of a simulated environment.
3. Click the mouse to simulate **Audio Jitter**, causing the pixels to destabilize in response to "sound data."

---
*Developed as part of the Conductor spec-driven framework.*
