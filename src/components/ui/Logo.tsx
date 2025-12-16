import React from 'react'

const Logo = () => {
  return (
    <div>
      <svg
  width="160"
  height="40"
  viewBox="0 0 160 40"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  role="img"
  aria-label="YourBrand logo"
>
  
  <defs>
    <linearGradient id="logoGradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#6366F1" />
      <stop offset="100%" stopColor="#D946EF" />
    </linearGradient>
  </defs>

  <rect
    x="0"
    y="4"
    width="32"
    height="32"
    rx="10"
    fill="url(#logoGradient)"
  />

 
  <path
    d="M10 24L16 14L22 24"
    stroke="white"
    stroke-width="2.5"
    stroke-linecap="round"
    stroke-linejoin="round"
  />


  <text
    x="44"
    y="26"
    fill="white"
    font-size="20"
    font-weight="700"
    font-family="Inter, system-ui, sans-serif"
    letter-spacing="-0.02em"
  >
    DevRoot
  </text>
</svg>
    </div>
  )
}

export default Logo

