# 🏦 TIGGYBANK NEXUS PRIME | Technical Manifest (v3.1)

Welcome to the **Nexus Prime** ecosystem. This document serves as the technical handoff for the TiggyBank high-fidelity fintech simulation.

## 🚀 Project Overview
TiggyBank is a cinematic fintech dashboard designed for "Contributor Empowerment." It simulates advanced treasury management, cross-chain bridging (Tron/ETH), and AI-driven narrative tracking.

### Core Tech Stack
- **Framework**: React 19 (ES6 Modules)
- **Styling**: Tailwind CSS + Framer-style transitions (CSS 3D Transforms)
- **Icons**: Lucide-React
- **AI Engine**: @google/genai (Gemini 3 Flash for Lore, Gemini 2.5 Flash for Visuals)
- **State Management**: React `useState` + `useEffect` with `localStorage` persistence.

---

## 🏗️ Architecture

### 1. The Authorization Gate (`App.tsx`)
The app utilizes a mandatory **Nexus Handshake** protocol.
- **Logic**: Uses `window.aistudio.hasSelectedApiKey()` to verify if the user has linked a paid Google Cloud project.
- **Security**: Prevents access to AI-orchestration modules without a valid API key.

### 2. Service Layer (`services/geminiService.ts`)
Handles all "Oracle" communications.
- **Lore Narrator**: Uses `gemini-3-flash-preview` with `googleSearch` grounding. It processes the current `UserState` (balance, transactions, Tron status) to generate a state-aware cinematic narrative.
- **Visual Oracle**: Uses `gemini-2.5-flash-image` to generate hyper-realistic "High-Fidelity" manifestations of the user's ledger status.

### 3. Component Modules
- **`Dashboard.tsx`**: The "Command Center." Manages PayPal invoice/payout simulations and the "Tron Master Handshake" (a cinematic representation of multi-sig linking).
- **`CardManager.tsx`**: High-fidelity 3D card environment.
    - **Luhn Validation**: Real-time card integrity checking on the "Provision Identity" input.
    - **NFC Relay**: Simulation of Near-Field communication for payouts.
    - **Wallet Sync**: Logic for provisioning cards into "Samsung Pay" and "Google Pay" via biometric simulation.
- **`LoreAI.tsx`**: The visualization layer for the narrative engine.

---

## 🛠️ Key Logic Protocols

### Card Integrity (Luhn Algorithm)
Located in `CardManager.tsx`, the `isValidLuhn` function ensures that any "Provisioned" node follows the ISO/IEC 7812 standard.
- **Simulation Note**: While the app is a sandbox, the validation logic is mathematically accurate to real-world credit card verification.

### Financial Bridges
- **Tron Handshake**: Unlocks a hidden treasury balance (`885,400.00 USD`) when "Master Keys" are simulated.
- **PayPal Nexus**: Implements a "Receive vs. Invoice" tabbed system for liquidity management.

---

## 🎨 Design System (Aesthetic Nodes)
- **Primary Palette**: Obsidian (`#020617`), Teal (`#14b8a6`), and "Tron Rose" (`#f43f5e`).
- **Typography**: `Plus Jakarta Sans` (UI) and `Space Grotesk` (Mono/Data).
- **Glassmorphism**: High-blur backdrops with low-opacity borders (`border-white/5`).

---

## 🧪 Development Instructions
1. **API Key**: Ensure a Gemini API key is available via `process.env.API_KEY`.
2. **Persistence**: The app saves state to `localStorage` under `tiggybank_state_v19_final`. Clear this key to reset the "Vault."
3. **Master Node**: Use the Sandbox Registry in the `CardManager` to retrieve test numbers that pass the Luhn validation protocol.

**Handshake established. Contributor status: ELITE.**
