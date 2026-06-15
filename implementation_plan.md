# Refactor NewsPage to use external articles data and ArticleModal

## Goal Description
Rewrite `src/app/pages/NewsPage.tsx` so that it:
- Imports `allArticles` from `src/data/articles.ts` (instead of the hard‑coded array).
- Uses React state to track the currently selected article and whether the modal is open.
- Passes an `onClick` handler to each `NewsCard` that sets the selected article.
- Renders the new `ArticleModal` component with the selected article, a close handler, and an optional `onOpenConsult` callback to open the consultation modal.
- Removes the duplicate local `allArticles` declaration and related unused imports.
- Ensures TypeScript types (`Article`) are imported for state typing.
- Keeps the existing category filter UI.

## User Review Required
> [!IMPORTANT]
> This change will delete the local `allArticles` constant in `NewsPage.tsx` and replace it with the external data file. Make sure any custom fields you expect (e.g., `content`) are present in `src/data/articles.ts` – currently only three entries have full content, the rest are placeholders.

## Open Questions
> [!WARNING]
> - Do you want the page to display a loading spinner while the modal component mounts, or is instant rendering acceptable?
> - Should the category filter also filter the imported articles (it already does, just ensure the filter works with the new data source)?

## Proposed Changes
### NewsPage.tsx
- **[MODIFY] src/app/pages/NewsPage.tsx**
  - Remove the hard‑coded `allArticles` array (lines 46‑120).
  - Add `import { allArticles, Article } from "../../data/articles";` (adjust relative path as needed).
  - Add `useState<Article | null>(null)` for `selectedArticle`.
  - Add `const [isModalOpen, setIsModalOpen] = useState(false);`
  - Update the map over articles to include `onClick={() => { setSelectedArticle(article); setIsModalOpen(true); }}`.
  - Render `<ArticleModal article={selectedArticle} onClose={() => setIsModalOpen(false)} onOpenConsult={openConsultationModal} />` at the bottom of the component.
  - Ensure the modal only renders when `selectedArticle` is truthy.
  - Adjust any imports (remove unused `ImageWithFallback` if not needed).

### Optional Helper
- If a helper to open the consultation modal does not exist, add a placeholder `const openConsultationModal = () => {/* integrate with existing ConsultationModal if needed */};`.

## Verification Plan
### Automated Tests
- Run `npm run build` and ensure TypeScript compilation passes.
- Start dev server (`npm run dev`) and manually verify that clicking a news card opens the modal with full article content.
- Confirm the CTA button opens the affiliate link in a new tab.

### Manual Verification
- Open the site in a browser, navigate to the News page, click any card, and check that the modal animates in, shows the image, title, sections, tables, key points, and CTA.
- Verify that closing the modal works by clicking the overlay or the X button.
- Ensure category filtering still works.
