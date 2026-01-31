---
name: frontend-skill
description: Build responsive and modern web pages, reusable components, layout, and styling using Next.js App Router.
---

# Frontend Skill – Pages, Components, Layout, Styling

## Instructions

- Build responsive pages using Next.js App Router
- Create reusable components for UI
- Implement layout and design patterns
- Apply consistent styling (Tailwind CSS / CSS modules)
- Integrate API calls with backend
- Follow spec-driven development for features

## Core Responsibilities

- **Page & Layout Creation**
  - Build pages according to project specifications
  - Implement layouts (headers, footers, sidebars, content areas)
  - Ensure responsiveness and accessibility

- **Component Design**
  - Build reusable components (buttons, forms, cards, modals)
  - Follow consistent UI patterns
  - Use props and state effectively

- **Styling**
  - Apply Tailwind CSS or chosen styling framework
  - Maintain consistent typography, colors, spacing
  - Keep mobile-first approach

- **API Integration**
  - Fetch data from backend endpoints
  - Display data in UI components
  - Handle loading, errors, and empty states

## Best Practices

- Keep components small and reusable
- Follow project UI conventions
- Test components on multiple screen sizes
- Avoid inline styles unless necessary
- Keep pages and components clean and readable

## Example Structure (Next.js + Tailwind)

```tsx
// components/Hero.tsx
export function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-400 to-purple-500">
      <h1 className="text-5xl font-bold animate-fade-in">Welcome to Hackathon TODO</h1>
      <p className="mt-4 text-xl animate-fade-in-delay">Manage your tasks efficiently</p>
      <button className="mt-6 px-6 py-3 bg-white text-blue-500 rounded-lg hover:bg-gray-100">Get Started</button>
    </section>
  );
}
