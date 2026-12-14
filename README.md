# Portfolio Website Template

# How to use the template

1. First click the use this template button and create a new repo.
   1. Click on the use this template button.
      ![alt text](<readme_assets/Screenshot From 2026-12-04 11-55-58.png>)
   2. On the "Create New Repository" page give your repo a name and make sure it is public.
2. Once you have your new repository create a new branch named main.
   1. Click on the dev branch dropdown![branch dropdown](readme_assets/image.png)
   2. Click on View all branches
   3. On the "Branches" page click on new branch
   4. Name the new branch main and make sure that the source is dev
      ![alt text](readme_assets/image-1.png)
3. Next Navigate to the Github Pages settings for the Repo.
   1. Click on Repo Settings in the navigation bar
      ![alt text](<readme_assets/Screenshot From 2026-12-04 12-04-59.png>)
   2. Click on Github Pages in the Repo settings sidebar
      ![alt text](<readme_assets/Screenshot From 2026-12-04 12-15-44.png>)
4. Once on the Github Pages settings change the source from deploy from branch to Github Actions.
   1. Click on the "deploy from a branch" dorpdown
   2. Click on Github Actions in the dropdown menu
5. Navigate to the Environments settings and add the main branch to the github-pages protection rule.
   1. Click on Environments in the settings sidebar
   2. Once on the Environments page click on the github-pages protection rule
   3. Scroll down to the "Deployment branches and tags" section.
   4. Click on "Add deployment branch or tag rule"
   5. Make sure that the ref type is a branch and make the name pattern `main`.
6. Next navigate to the Github Actions page and run the Deploy Next.js site to Pages from the main branch.
   1. Click on the Actions button in the navigation bar.
   2. In the workflows sidebar click on the Deploy Next.js site to Pages button
   3. Click Run workdown after selecting the main branch.
7. Now your site will deploy any changes that are made to the main branch.

![Next.js](https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23407ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![ReactQuery](https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=react-query&logoColor=white)
![ShadCN](https://img.shields.io/badge/shadcn/ui-000000?style=for-the-badge&logo=shadcn/ui&logoColor=white)
<br/>
![ESLint](https://img.shields.io/badge/ESLint-4B3263?style=for-the-badge&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/prettier-1A2C34?style=for-the-badge&logo=prettier&logoColor=F7BA3E)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![Figma](https://img.shields.io/badge/figma-%23F24E1E.svg?style=for-the-badge&logo=figma&logoColor=white)

## Figma

[Portafolio Template Figma](https://www.figma.com/design/PeScIxh5VkfWz8H9Zx72GS/Orbe---Portfolio-Template--Preview-?node-id=2340-323273&p=f&t=r5ve3UsFCXmFSWh4-0)

## Node.js

Portfolio Website Template runs on Node.js Version 20.10.0 and higher. Please ensure you have Node.js installed via the [official website](https://nodejs.org/en).

## Next.js

This project is built using [Next.js](https://nextjs.org), a React framework. Next.js is automatically installed when you install all dependencies for this project.

## Environment Variables

The following environment variables are required and must be stored in an `.env` file:

```env
N/A
```

## Commands

### Dependencies

```bash
# Install dependencies
npm i

# Add dependency
npm i <dependency>

# Remove dependency
npm un <dependency>
```

### Running the Website Locally

```bash
# Open a browser at localhost:3000
npm run dev
```

### Formatting Code via Prettier

```bash
# Rewrite code recursively with proper formatting
npm run format

# Show formatting differences recursively
npm run check
```

### Linting Code via Eslint

```bash
npm run eslint
```

### Build the Website

```bash
npm run build
```
