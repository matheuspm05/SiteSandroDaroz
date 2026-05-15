const icons = {
  clipboard: (
    <>
      <path d="M9 4h6" />
      <path d="M9 2h6a1 1 0 0 1 1 1v2H8V3a1 1 0 0 1 1-1Z" />
      <path d="M6 5h12v16H6z" />
    </>
  ),
  tooth: (
    <path d="M8.2 3.8c1.6-1 2.8-.8 3.8.1 1-.9 2.2-1.1 3.8-.1 2 1.2 2.6 3.8 1.7 6.1-.5 1.2-1.3 2.1-1.7 3.4-.6 1.9-.6 4.9-2.3 6-.8.5-1.7.1-2.1-.8L12 16l-.4 2.5c-.4.9-1.3 1.3-2.1.8-1.7-1.1-1.7-4.1-2.3-6-.4-1.3-1.2-2.2-1.7-3.4-.9-2.3-.3-4.9 1.7-6.1Z" />
  ),
}

function Icon({ name, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {icons[name]}
    </svg>
  )
}

export default Icon
