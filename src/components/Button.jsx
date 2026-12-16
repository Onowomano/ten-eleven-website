import './Button.css'

/**
 * The site's call-to-action button, rendered as a link.
 *
 * variant  'outline' (ivory border, ivory text), 'solid' (ivory fill, maroon text)
 *          or 'maroon' (maroon fill, ivory text, for ivory backgrounds)
 * icon     show the arrow-up-right after the label
 * whatsapp show the WhatsApp icon before the label
 * external open in a new tab (default: true, since most buttons go to booking)
 */
export default function Button({
  href,
  variant = 'outline',
  icon = false,
  whatsapp = false,
  external = true,
  className = '',
  children,
  ...rest
}) {
  return (
    <a
      href={href}
      className={`button button--${variant} ${className}`}
      {...(external && { target: '_blank', rel: 'noopener' })}
      {...rest}
    >
      {whatsapp && <span className="button__whatsapp" aria-hidden="true" />}
      <span className="button__label">{children}</span>
      {icon && (
        // lucide/arrow-up-right, drawn in currentColor so it follows the variant.
        <svg
          className="button__icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 7h10v10M7 17 17 7" />
        </svg>
      )}
    </a>
  )
}
