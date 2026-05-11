# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-01-01

### Added
- Initial release of Word Grid Puzzle
- Daily puzzle generation with date-based seeding
- 4x4 grid with word grouping mechanics
- Color-coded difficulty levels (Yellow, Green, Blue, Purple)
- Mistake tracking system (max 4 mistakes)
- Shuffle functionality for grid rearrangement
- Auto-save game state persistence
- Theme persistence
- Responsive design for mobile and desktop

### Technical
- TypeScript-based codebase
- ESNext modules with esbuild bundler
- localStorage for data persistence
- Clean module separation (puzzle-data, game-engine, ui, shuffle, storage, index)
