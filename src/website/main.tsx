import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ComparePage } from './Compare'
import { Page } from './Page'
import { PageV2 } from './PageV2'
import './site.css'
import { startMeasuring } from './analytics'
import { VARIANT } from './variant'

startMeasuring()

/** Which page this is: the page's own <html data-page> says (website/srovnani, website/en/comparison); none is home. */
const page = document.documentElement.dataset.page

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {page === 'compare' ? <ComparePage /> : VARIANT === 2 ? <PageV2 /> : <Page />}
  </StrictMode>,
)
