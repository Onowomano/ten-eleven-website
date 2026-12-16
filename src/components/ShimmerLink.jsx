import Shimmer from './Shimmer.jsx'
import './ShimmerLink.css'

// Gold text link with a chevron, opening in a new tab.
export default function ShimmerLink({ href, className = '', children }) {
  return (
    <Shimmer as="a" className={`shimmer-link ${className}`} href={href} target="_blank" rel="noopener">
      {children}
      <span className="shimmer-link__chevron" />
    </Shimmer>
  )
}
