# Contributing to Tano Shield

Thank you for your interest in contributing to Tano Shield! This document provides guidelines and instructions for contributing to this project.

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md) to foster an open and welcoming environment.

## Getting Started

1. Fork the repository on GitHub
2. Clone your fork locally
   ```bash
   git clone https://github.com/your-username/tano-shield.git
   cd tano-shield
   ```
3. Install dependencies
   ```bash
   npm install
   ```
4. Create a branch for your feature or bugfix
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

1. Make your changes in your feature branch
2. Add or update tests as necessary
3. Ensure all tests pass
   ```bash
   npm test
   ```
4. Build the package to verify it works
   ```bash
   npm run build
   ```
5. Commit your changes with a descriptive commit message
   ```bash
   git commit -m "Add feature: your feature description"
   ```
6. Push your branch to your fork
   ```bash
   git push origin feature/your-feature-name
   ```
7. Create a Pull Request from your fork to the main repository

## Code Style

- Follow the existing code style in the project
- Use ES6+ features where appropriate
- Document your code with JSDoc comments
- Keep functions small and focused on a single responsibility
- Use meaningful variable and function names

## Testing

- Write tests for all new features and bug fixes
- Ensure all tests pass before submitting a Pull Request
- Aim for high test coverage

## Documentation

- Update the README.md if your changes affect the public API or usage
- Add JSDoc comments to all public methods and classes
- Update TypeScript definitions (index.d.ts) if you change the API

## Pull Request Process

1. Update the README.md with details of changes to the interface, if applicable
2. Update the version number in package.json following semantic versioning
3. The PR will be merged once it has been reviewed and approved by a maintainer

## Adding New Features

When adding new features, please follow these guidelines:

1. Discuss major changes in an issue before implementing
2. Follow the modular architecture of the project
3. Maintain backward compatibility when possible
4. Add appropriate error handling
5. Document the new feature in the README.md

## Reporting Bugs

- Use the GitHub issue tracker to report bugs
- Describe the bug in detail
- Include steps to reproduce the bug
- Include information about your environment (OS, Node.js version, etc.)
- If possible, provide a minimal code example that reproduces the bug

## Feature Requests

- Use the GitHub issue tracker to request features
- Clearly describe the feature and its use case
- Explain how the feature would benefit the project

## Questions

If you have questions about contributing, please open an issue with the "question" label.

Thank you for contributing to Tano Shield!