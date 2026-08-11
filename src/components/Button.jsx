import './Button.css'

/**
 * A shared, accessible button component.
 */
export function Button({
  children,
  className = '',
  disabled = false,
  type = 'button',
  variant = 'primary',
  ...props
}) {
  const classes = ['shared-button', `shared-button--${variant}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <button className={classes} disabled={disabled} type={type} {...props}>
      {children}
    </button>
  )
}
