# AGENTS.md

## Tech Stack

- React
- TypeScript
- Vite
- TailwindCSS

## Engineering Principles

- Prioritize correctness, readability, and maintainability over clever solutions.
- Keep the implementation simple unless complexity is required.
- Prefer composition over duplication.
- Follow established React and TypeScript best practices.

## Code Quality

- Use TypeScript and avoid `any` unless explicitly justified.
- Use meaningful names for variables, functions, components, and files.
- Prefer small, focused functions and components.
- Remove unused code and dead paths.
- Handle loading, empty, and error states where applicable.

## React Guidelines

- Use functional components and React hooks.
- Keep UI components focused on presentation.
- Extract reusable logic into custom hooks.
- Avoid unnecessary re-renders and state duplication.
- Lift state only when needed.

## Project Structure

- Components contain UI logic.
- Hooks contain reusable stateful logic.
- Services contain API and business logic.
- Shared types/interfaces should be centrally defined.
- Keep concerns separated and modules loosely coupled.

## Development Workflow

For every task:

1. Understand requirements and identify edge cases.
2. Explain the approach before implementation.
3. Build incrementally in small verifiable steps.
4. Validate the solution after each major change.
5. Explain important design decisions and trade-offs.

## Before Completing

- Verify the application builds successfully.
- Fix TypeScript and linting issues.
- Ensure code is production-ready.
- Summarize what was implemented and any assumptions made.