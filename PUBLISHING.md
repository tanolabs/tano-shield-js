# Publishing Guide for Tano Shield

This document outlines the steps to publish the Tano Shield package to npm.

## Prerequisites

1. You need an npm account. Create one at [npmjs.com](https://www.npmjs.com/signup) if you don't have one.
2. You need to be logged in to npm in your terminal. Run `npm login` and follow the prompts.
3. You need to have appropriate access rights to the `@tano` organization on npm.

## Before Publishing

1. Make sure all tests pass:
   ```bash
   npm test
   ```

2. Update the version number in `package.json` following [semantic versioning](https://semver.org/):
   - MAJOR version for incompatible API changes
   - MINOR version for added functionality in a backward-compatible manner
   - PATCH version for backward-compatible bug fixes

3. Build the package to ensure the distribution files are up-to-date:
   ```bash
   npm run build
   ```

4. Review the package contents to ensure only the necessary files will be published:
   ```bash
   npm pack
   ```
   This creates a tarball that you can inspect to verify the contents.

## Publishing

1. For a regular release:
   ```bash
   npm publish --access public
   ```

2. For a beta release:
   ```bash
   npm publish --access public --tag beta
   ```

3. For an alpha release:
   ```bash
   npm publish --access public --tag alpha
   ```

   Note: The `--access public` flag is required when publishing a scoped package (@tanolabs/shield) for the first time.

## After Publishing

1. Create a git tag for the release:
   ```bash
   git tag v1.0.0  # Replace with your version
   git push origin v1.0.0
   ```

2. Update the release notes in your repository (if applicable).

3. Announce the new release to users through appropriate channels.

## GitHub Automation

This repository includes the following GitHub automation:

1. **Continuous Integration (CI)**:
   - A GitHub Actions workflow runs automatically on every push and pull request
   - It installs dependencies, builds the package, and runs tests
   - Check the status of these checks in the GitHub UI before publishing

2. **Automated Release Process**:
   - When you push a version tag (e.g., `v1.0.0`), a GitHub Actions workflow automatically:
     - Runs tests and builds the package
     - Creates a GitHub Release with release notes
     - Publishes the package to npm
   - This requires an NPM_TOKEN secret to be configured in your GitHub repository

3. **Automated Changelog Generation**:
   - Use the "Prepare Release" workflow in the GitHub Actions tab
   - Select the release type (major, minor, patch)
   - The workflow will:
     - Update the version in package.json
     - Update CHANGELOG.md based on commit messages
     - Create a git tag
     - Push changes and tag to the repository
   - This workflow works best with [Conventional Commits](https://www.conventionalcommits.org/)

4. **Dependabot Security Updates**:
   - Dependabot is configured to create pull requests for security updates
   - These PRs are created monthly and limited to 5 open PRs at a time
   - Review and merge these PRs promptly to keep dependencies secure

## Automated Publishing Workflow

With the GitHub automation in place, here's the recommended workflow for publishing:

1. Make changes using conventional commit messages:
   - `feat: add new feature` (triggers a MINOR version bump)
   - `fix: resolve bug` (triggers a PATCH version bump)
   - `docs: update documentation` (no version bump)
   - `BREAKING CHANGE: description` (triggers a MAJOR version bump)

2. When ready to release:
   - Go to the "Actions" tab in GitHub
   - Select the "Prepare Release" workflow
   - Click "Run workflow"
   - Select the release type (patch, minor, major)
   - Click "Run workflow"

3. The automation will:
   - Update the version in package.json
   - Update CHANGELOG.md
   - Create a git tag
   - Push changes and tag
   - Trigger the "Release" workflow which will:
     - Run tests
     - Create a GitHub Release
     - Publish to npm

This automated process replaces the manual steps in the "Publishing" and "After Publishing" sections.

## Troubleshooting

- If you get an error about the package name being taken, you may need to use a different scope or package name.

- If you get permission errors, make sure you're logged in with the correct npm account and have the necessary permissions.

- If you need to unpublish a version (within 72 hours of publishing):
  ```bash
  npm unpublish @tanolabs/shield@1.0.0