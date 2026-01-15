# Southern Sweden Spa Championship

An interactive bracket-style tournament web application that helps users find their perfect spa destination in Southern Sweden through head-to-head comparisons.

## Features

- **Mobile-First Design**: Optimized for portrait orientation on smartphones
- **Interactive Tournament**: 8 matchups across 3 themed brackets
- **Progressive Navigation**: Move forward and backward through matchups
- **State Persistence**: Resume your tournament if you close the browser
- **Accessible**: WCAG-compliant with keyboard navigation and screen reader support
- **Responsive**: Works seamlessly on mobile, tablet, and desktop devices

## Tournament Structure

The tournament features 16 spa destinations organized into 3 brackets:

1. **The Småland & Vicinity Qualifiers** (3 matchups)
   - Short travel time from Växjö vs. Historic Environments

2. **The Halland & West Coast Clash** (3 matchups)
   - Unique Concepts and Water Experiences

3. **The Skåne South & Ridge** (2 matchups)
   - Views, Hideaways, and 'More is More'

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A local web server (or just open `index.html` directly)

### Installation

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd Spa-picker
   ```

2. Open the application:
   - **Simple method**: Open `index.html` in your web browser
   - **Local server** (recommended for development):
     ```bash
     # Python 3
     python -m http.server 8000

     # Node.js
     npx serve
     ```
   - Navigate to `http://localhost:8000` in your browser

## Usage

1. **Start**: Click "Start Tournament" on the welcome screen
2. **Choose**: Review each matchup and select your preferred spa by clicking the "Choose" button
3. **Navigate**: Use "Back" to review previous choices or "Reset" to start over
4. **Results**: After all matchups, view your winning spa and the journey you took

## Technical Stack

- **HTML5**: Semantic markup for accessibility
- **CSS3**: Mobile-first responsive design with CSS custom properties
- **Vanilla JavaScript**: No dependencies, pure ES6+ code
- **LocalStorage**: State persistence across sessions

## File Structure

```
Spa-picker/
├── index.html           # Main HTML structure
├── styles.css           # Mobile-first responsive styles
├── app.js              # Tournament logic and state management
├── tournament-data.json # Spa data and tournament structure
└── README.md           # Documentation
```

## Mobile Optimization

- **Touch-Friendly**: All interactive elements are minimum 44x44px
- **Responsive Breakpoints**:
  - Mobile: < 768px (stacked layout)
  - Tablet: 768-1024px (side-by-side cards)
  - Desktop: > 1024px (enhanced spacing)
- **Performance**: Fast load times, minimal animations
- **Viewport**: Properly configured to prevent zoom issues

## Accessibility Features

- Semantic HTML structure
- ARIA labels and live regions
- Keyboard navigation support
- High contrast mode support
- Focus indicators for all interactive elements
- Respects `prefers-reduced-motion`
- Minimum 16px font size for readability

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- iOS Safari (latest)
- Chrome Android (latest)

## Future Enhancements

Potential features for future versions:
- Swipe gestures for mobile navigation
- Share results as image
- Custom tournament creation
- Detailed spa comparison view
- Filter and search capabilities
- PWA offline support
- Multi-language support

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
