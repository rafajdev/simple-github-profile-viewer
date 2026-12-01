interface LogoProps {
  className?: string
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <img
      className={'logo ' + className}
      src={`${import.meta.env.BASE_URL}favicon.svg`}
      width="40"
      height="40"
      alt=""
      aria-hidden="true"
    />
  )
}
