# Modern Counter App

A sleek, responsive counter application built with React, TypeScript, and Tailwind CSS featuring smooth animations and a monochromatic design.

## Features

- **Increment/Decrement**: Adjust the counter value with smooth button interactions
- **Reset Functionality**: Reset counter back to zero instantly
- **Smooth Animations**: Counter scales up when changed, buttons have hover/active states
- **Responsive Design**: Works seamlessly across all device sizes
- **Monochromatic Theme**: Clean grayscale design with subtle shadows and gradients
- **TypeScript**: Full type safety throughout the application
- **Status Indicators**: Visual feedback for positive, negative, and zero values

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: CSS Transitions via Tailwind

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Download or clone this project
2. Install dependencies:
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. Run the development server:
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

- **Increment**: Click the "+" button to increase the counter
- **Decrement**: Click the "-" button to decrease the counter  
- **Reset**: Click the "Reset" button to return counter to zero

The counter display will briefly scale up when the value changes, and the status indicator will show different states for positive (↑), negative (↓), and zero (○) values.

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx          # Main page component
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   └── counter.tsx       # Counter component with logic
└── README.md
\`\`\`

## Customization

The counter app uses a monochromatic color scheme with Tailwind CSS. You can easily customize:

- **Colors**: Modify the gray scale values in `counter.tsx`
- **Animations**: Adjust transition durations and transform scales
- **Layout**: Change spacing, sizing, and responsive breakpoints
- **Functionality**: Extend with features like step size, min/max values, or persistence

## License

This project is open source and available under the MIT License.
