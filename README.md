# Visual Styling Playground

A real-time web development playground for experimenting with HTML and CSS styling. Edit markup and styles on the fly and see instant visual feedback in the canvas panel.

## Features

- **Real-time HTML/CSS Editing**: Edit HTML and CSS code with live preview
- **Interactive Canvas**: Visual canvas panel to see styling changes instantly
- **Comprehensive Controls**: Extensive styling controls including:
  - Color and appearance properties
  - Layout and positioning
  - Typography settings
  - Effects and transforms
  - SVG styling
  - User interface components
  - Lists and tables styling
- **Monaco Editor Integration**: Professional code editing experience
- **Responsive Design**: Clean, modern interface built with Tailwind CSS
- **State Management**: Powered by Zustand for efficient state handling

## Technologies Used

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Monaco Editor** - Professional code editor
- **Lucide React** - Beautiful icons
- **Zustand** - Lightweight state management

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd visual-styling-playground
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **HTML Tab**: Edit your HTML markup in the left panel
2. **CSS Tab**: Write your CSS styles in the editor
3. **Canvas Panel**: View the rendered result in real-time
4. **Controls Panel**: Use the right panel controls to apply various styling properties
5. **Real-time Sync**: Changes are reflected instantly in the canvas

## Project Structure

```
visual-styling-playground/
├── components/
│   ├── CanvasPanel.tsx          # Main canvas display
│   ├── ControlsPanel.tsx        # Styling controls sidebar
│   ├── EditorPanel.tsx          # Code editor interface
│   ├── controls/                # Individual control sections
│   │   ├── ColorAppearanceSection.tsx
│   │   ├── EffectsSection.tsx
│   │   ├── LayoutSection.tsx
│   │   ├── ListsTablesSection.tsx
│   │   ├── SvgStylingSection.tsx
│   │   ├── TypographySection.tsx
│   │   └── UserInterfaceSection.tsx
│   └── generalInputs/           # Reusable input components
│       ├── ButtonGroup.tsx
│       ├── ColorInput.tsx
│       ├── PatternInput.tsx
│       └── SmartDimensionInput.tsx
├── utils/
│   └── helpers.ts               # Utility functions
├── App.tsx                      # Main application component
├── store.ts                     # Zustand state management
├── types.ts                     # TypeScript type definitions
├── index.html                   # HTML entry point
├── index.css                    # Global styles
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Project dependencies
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
