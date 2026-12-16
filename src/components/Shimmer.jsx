import './Shimmer.css'

// Gold content with a brighter copy on top, seen only through a moving band.
export default function Shimmer({ as: Tag = 'span', className = '', children, ...rest }) {
  return (
    <Tag className={`shimmer ${className}`} {...rest}>
      {children}
      <span className="shimmer__sweep" aria-hidden="true">
        {children}
      </span>
    </Tag>
  )
}
