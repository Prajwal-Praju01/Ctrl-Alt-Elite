import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

export function ToothIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path
        d="M24 5C18 5 12 7 9 11C6 15 6 21 8 25C10 30 12 36 13 41C13.3 42.6 14.8 43.7 16.4 43.4C17.3 43.2 18 42.4 18.1 41.5C18.8 36.4 20.6 29 24 29C27.4 29 29.2 36.4 29.9 41.5C30.1 43.1 31.5 44.2 33.1 44C34.3 43.9 35.2 43 35.5 41.8C36.7 36.7 38.6 30.3 40.3 25.7C42.2 20.7 42 15 39 11C36 7 30 5 24 5Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <path d="M5 4.5C5 3.7 5.7 3 6.5 3H9L10.4 6.9C10.6 7.5 10.5 8.1 10.1 8.6L8.8 10.1C9.8 12.1 11.4 13.7 13.4 14.7L14.9 13.4C15.4 13 16 12.9 16.6 13.1L20.5 14.5V17C20.5 17.8 19.8 18.5 19 18.5H18C10.8 18.5 5 12.7 5 5.5V4.5Z" />
    </svg>
  )
}

export function ClockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.8V12L15.2 14" />
    </svg>
  )
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <path
        d="M9.7 25L11 20.3C10.2 18.9 9.8 17.2 9.8 15.5C9.8 10.6 13.8 6.6 18.7 6.6C23.6 6.6 27.6 10.6 27.6 15.5C27.6 20.4 23.6 24.4 18.7 24.4C17 24.4 15.4 24 13.9 23.2L9.7 25Z"
        fill="white"
      />
      <path
        d="M22.4 18.5C22.2 18.4 21.1 17.9 20.9 17.8C20.7 17.7 20.5 17.7 20.3 17.9C20.1 18.1 19.7 18.6 19.6 18.7C19.4 18.8 19.3 18.9 19.1 18.8C18.9 18.7 18.1 18.4 17.2 17.5C16.5 16.9 16 16.1 15.8 15.9C15.7 15.7 15.8 15.5 15.9 15.3C16 15.2 16.1 15.1 16.2 14.9C16.3 14.8 16.3 14.7 16.4 14.5C16.5 14.4 16.4 14.2 16.4 14.1C16.3 14 15.9 12.9 15.7 12.4C15.5 11.9 15.3 12 15.1 12H14.6C14.4 12 14.2 12.1 14.1 12.3C13.9 12.5 13.3 13 13.3 14C13.3 15 14.1 16 14.2 16.2C14.3 16.3 15.7 18.6 18 19.6C20.3 20.6 20.3 20.2 20.8 20.2C21.3 20.2 22.2 19.7 22.4 19.3C22.7 18.9 22.7 18.6 22.6 18.5H22.4Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path d="M4 7H20M4 12H20M4 17H20" />
    </svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  )
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <path d="M5 12H19" />
      <path d="M13.5 6.5L19 12L13.5 17.5" />
    </svg>
  )
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <path d="M6 9L12 15L18 9" />
    </svg>
  )
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 3.5L14.9 9.5L21.5 10.4L16.7 15L17.9 21.5L12 18.3L6.1 21.5L7.3 15L2.5 10.4L9.1 9.5L12 3.5Z" />
    </svg>
  )
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 8.5V6.8C13.5 6.1 14.1 5.5 14.8 5.5H16.5V2H13.8C10.8 2 9 3.8 9 6.8V8.5H6V12H9V22H13.5V12H16.4L16.9 8.5H13.5Z" />
    </svg>
  )
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  )
}

export function YouTubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M21.6 8.7C21.4 7.5 20.5 6.6 19.3 6.4C17.5 6 12 6 12 6C12 6 6.5 6 4.7 6.4C3.5 6.6 2.6 7.5 2.4 8.7C2 10.6 2 12 2 12C2 12 2 13.4 2.4 15.3C2.6 16.5 3.5 17.4 4.7 17.6C6.5 18 12 18 12 18C12 18 17.5 18 19.3 17.6C20.5 17.4 21.4 16.5 21.6 15.3C22 13.4 22 12 22 12C22 12 22 10.6 21.6 8.7ZM10 15V9L15.2 12L10 15Z" />
    </svg>
  )
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <path d="M12 21C12 21 18 15.5 18 10.6C18 7.5 15.3 5 12 5C8.7 5 6 7.5 6 10.6C6 15.5 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2" />
    </svg>
  )
}

export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7L12 13L20 7" />
    </svg>
  )
}
