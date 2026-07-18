

https://github.com/user-attachments/assets/8a9bc7e1-e403-46d9-904d-f9d83877807e

# Fridge to Food

A fridge-to-recipe web app — list what's in your fridge and get back a real, structured recipe instead of a chatbot conversation. Includes a scalable ingredient checklist, checkable cooking steps, and smart ingredient swaps for anything you're missing.



## How it works
Enter your available ingredients, and the app calls the OpenAI API with a forced structured (JSON) output — so you always get a clean, predictable recipe object (title, scaled ingredients, steps, swaps) instead of free-form text that needs parsing.

## Tech stack
- **TanStack Start** (full-stack React framework with SSR) + Vite
- **TypeScript**
- **Tailwind CSS** + Radix UI components
- **OpenAI API** for structured recipe generation
- Proper loading, error, and stale-response handling on the frontend

## Notes
Initially scaffolded with Lovable and iterated on from there.
