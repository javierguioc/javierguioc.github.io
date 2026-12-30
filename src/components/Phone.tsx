/** A picture of an app inside an iPhone drawn with CSS. Its size follows the width it is given. */
export default function Phone({ src, alt, light = false, className = '' }: { src: string; alt: string; light?: boolean; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <img src={src} alt={alt} width={640} height={1387} loading="lazy" decoding="async" />
        <div aria-hidden="true" className={`phone-bar ${light ? 'text-[#101a33]' : 'text-white'}`}>
          <span>9:41</span>
          <svg viewBox="0 0 78 14" fill="currentColor">
            <rect x="0" y="9" width="3.4" height="5" rx="1" />
            <rect x="5" y="6.4" width="3.4" height="7.6" rx="1" />
            <rect x="10" y="3.4" width="3.4" height="10.6" rx="1" />
            <rect x="15" y="0.4" width="3.4" height="13.6" rx="1" />
            <path d="M35 2.2c3.1 0 6 1.2 8.1 3.3l-1.7 1.8A9.2 9.2 0 0 0 35 4.7a9.2 9.2 0 0 0-6.4 2.6l-1.7-1.8A11.6 11.6 0 0 1 35 2.2Zm0 4.5c1.9 0 3.6.7 4.9 2l-1.7 1.8a4.6 4.6 0 0 0-6.4 0l-1.7-1.8c1.3-1.3 3-2 4.9-2Zm0 4.4 2 1.1-2 1.8-2-1.8 2-1.1Z" />
            <rect x="50.6" y="0.9" width="22.8" height="12.2" rx="3.6" fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
            <rect x="52.4" y="2.7" width="19.2" height="8.6" rx="2.1" />
            <rect x="74.8" y="4.8" width="1.6" height="4.4" rx="0.8" opacity="0.5" />
          </svg>
        </div>
        <span aria-hidden="true" className="phone-island" />
        <span aria-hidden="true" className={`phone-home ${light ? 'bg-[#101a33]' : 'bg-white'}`} />
      </div>
    </div>
  )
}
