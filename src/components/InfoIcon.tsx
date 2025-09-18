

interface InfoIconProps {
  width?: number;
  height?: number;
  className?: string;
  fill?: string;
  strokeColor?: string;
  strokeWidth?: number;
  isOpen?: boolean;
}

export default function InfoIcon({
  width = 72,
  height = 72,
  className = 'z-[10]',
  fill = 'black',
  strokeColor = 'white',
  strokeWidth = 4.51277,
  isOpen = false
}: InfoIconProps) {
  return (
    <div className="info-icon relative grid place-items-center">
      <svg
        width={width}
        height={height}
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className}  transition-transform duration-300 origin-center ${isOpen ? 'rotate-45' : 'rotate-0'}`}
      >
        <g filter="url(#filter0_d_1_177)">
          <circle cx="36" cy="36" r="21.7449" fill={fill} />
        </g>
        <path
          d="M36 21V51M21 36H51"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />
        <defs>
          <filter
            id="filter0_d_1_177"
            x="5"
            y="5"
            width="71.4897"
            height="71.4897"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feMorphology
              radius="5"
              operator="dilate"
              in="SourceAlpha"
              result="effect1_dropShadow_1_177"
            />
            <feOffset dx="4" dy="4" />
            <feGaussianBlur stdDeviation="4.5" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.18 0"
            />
            <feBlend
              mode="normal"
              in2="BackgroundImageFix"
              result="effect1_dropShadow_1_177"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect1_dropShadow_1_177"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
      {!isOpen && <div className="bg-neutral-950 w-20 h-20 left-[-4px] top-[-4px] rounded-full absolute  animate-blip motion-reduce:animate-none"></div>}
    </div>
  );
}
