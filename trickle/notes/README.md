# Project FoodLore

## Overview
FoodLore (食趣) is a social ice-breaker web application designed to generate creative stories and conversation topics based on food photos.

## Key Features
- **Snap & Scan**: Upload or take a photo of a dish.
- **History Log**: Automatically saves analyzed dishes and stories for later viewing.
- **AI Vision**: Automatically identifies the dish name using Doubao Vision model (Configured with Image Compression).
- **Manual Confirmation**: Users can verify or edit the identified dish name.
- **Tri-Prism Engine**: Generates 3 distinct personas (Gossiper, Geek, Romantic) using AI.
- **Talk Tosser**: Provides conversation starters.
- **Dining Daily**: Generates a shareable poster card.

## Configuration
Doubao AI Model is configured in `utils/flavorEngine.js`:
- `apiKey`: Configured (Ends with ...af8a5)
- `endpointId`: Configured (ep-20260106120516-6s2wh)
- **Note**: Images are compressed to max 512px before API call to prevent 502 Bad Gateway errors.

## Tech Stack
- React 18
- TailwindCSS
- Lucide Icons
- html2canvas (Image Generation)
- Volcengine Ark API (Doubao)
