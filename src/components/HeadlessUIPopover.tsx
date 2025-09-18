import * as React from 'react';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';

interface HeadlessUIPopoverProps {
  children?: React.ReactNode;
  trigger: React.ReactNode | ((props: { open: boolean }) => React.ReactNode);
  title?: string;
  description?: string;
  className?: string;
  popupClassName?: string;
  triggerClassName?: string;
  showArrow?: boolean;
  ariaLabel?: string;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end';
  offset?: number;
}

function ArrowSvg(props: React.ComponentProps<'svg'>) {
  return (
    <svg width="20" height="10" viewBox="0 0 20 10" fill="none" {...props}>
      <path
        d="M9.66437 2.60207L4.80758 6.97318C4.07308 7.63423 3.11989 8 2.13172 8H0V10H20V8H18.5349C17.5468 8 16.5936 7.63423 15.8591 6.97318L11.0023 2.60207C10.622 2.2598 10.0447 2.25979 9.66437 2.60207Z"
        className="fill-white"
      />
      <path
        d="M8.99542 1.85876C9.75604 1.17425 10.9106 1.17422 11.6713 1.85878L16.5281 6.22989C17.0789 6.72568 17.7938 7.00001 18.5349 7.00001L15.89 7L11.0023 2.60207C10.622 2.2598 10.0447 2.2598 9.66436 2.60207L4.77734 7L2.13171 7.00001C2.87284 7.00001 3.58774 6.72568 4.13861 6.22989L8.99542 1.85876Z"
        className="fill-gray-200"
      />
      <path
        d="M10.3333 3.34539L5.47654 7.71648C4.55842 8.54279 3.36693 9 2.13172 9H0V8H2.13172C3.11989 8 4.07308 7.63423 4.80758 6.97318L9.66437 2.60207C10.0447 2.25979 10.622 2.2598 11.0023 2.60207L15.8591 6.97318C16.5936 7.63423 17.5468 8 18.5349 8H20V9H18.5349C17.2998 9 16.1083 8.54278 15.1901 7.71648L10.3333 3.34539Z"
        className="fill-gray-300"
      />
    </svg>
  );
}

export default function HeadlessUIPopover({
  children,
  trigger,
  title,
  description,
  className = '',
  popupClassName = '',
  triggerClassName = '',
  showArrow = true,
  ariaLabel,
  position = 'bottom',
  offset = 8
}: HeadlessUIPopoverProps) {
  const defaultTriggerClasses = 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 hover:scale-105';
  const basePopupClasses = 'absolute z-[99999] rounded-[6px] bg-white border border-black shadow-lg px-4 py-4 max-w-sm w-72 text-gray-900 transform transition-all duration-200 ease-out';

  // Position classes based on position prop
  const getPositionClasses = () => {
    const offsetClasses = {
      4: 'mt-1 mb-1 ml-1 mr-1',
      8: 'mt-2 mb-2 ml-2 mr-2', 
      12: 'mt-3 mb-3 ml-3 mr-3',
      16: 'mt-4 mb-4 ml-4 mr-4'
    };
    
    const offsetClass = offsetClasses[offset as keyof typeof offsetClasses] || 'mt-2 mb-2 ml-2 mr-2';
    
    switch (position) {
      case 'top':
        return `bottom-full ${offsetClass.split(' ')[1]} left-1/2 -translate-x-1/2`;
      case 'top-start':
        return `bottom-full ${offsetClass.split(' ')[1]} left-0`;
      case 'top-end':
        return `bottom-full ${offsetClass.split(' ')[1]} right-0`;
      case 'bottom':
        return `top-full ${offsetClass.split(' ')[0]} left-1/2 -translate-x-1/2`;
      case 'bottom-start':
        return `top-full ${offsetClass.split(' ')[0]} left-0`;
      case 'bottom-end':
        return `top-full ${offsetClass.split(' ')[0]} right-0`;
      case 'left':
        return `right-full ${offsetClass.split(' ')[3]} top-1/2 -translate-y-1/2`;
      case 'left-start':
        return `right-full ${offsetClass.split(' ')[3]} top-0`;
      case 'left-end':
        return `right-full ${offsetClass.split(' ')[3]} bottom-0`;
      case 'right':
        return `left-full ${offsetClass.split(' ')[2]} top-1/2 -translate-y-1/2`;
      case 'right-start':
        return `left-full ${offsetClass.split(' ')[2]} top-0`;
      case 'right-end':
        return `left-full ${offsetClass.split(' ')[2]} bottom-0`;
      default:
        return `top-full ${offsetClass.split(' ')[0]} left-1/2 -translate-x-1/2`;
    }
  };

  // Arrow position and rotation based on panel position
  const getArrowClasses = () => {
    switch (position) {
      case 'top':
      case 'top-start':
      case 'top-end':
        return 'absolute top-full left-1/2 -translate-x-1/2 rotate-180';
      case 'bottom':
      case 'bottom-start':
      case 'bottom-end':
        return 'absolute -top-2 left-1/2 -translate-x-1/2';
      case 'left':
      case 'left-start':
      case 'left-end':
        return 'absolute left-full top-1/2 -translate-y-1/2 -rotate-90';
      case 'right':
      case 'right-start':
      case 'right-end':
        return 'absolute right-full top-1/2 -translate-y-1/2 rotate-90';
      default:
        return 'absolute -top-2 left-1/2 -translate-x-1/2';
    }
  };

  const defaultPopupClasses = `${basePopupClasses} ${getPositionClasses()}`;

  return (
    <div className={className}>
      <Popover className="relative">
        {({ open }) => (
          <>
            <PopoverButton 
              className={`${defaultTriggerClasses} ${triggerClassName}`}
              aria-label={ariaLabel}
            >
              {typeof trigger === 'function' ? trigger({ open }) : trigger}
            </PopoverButton>
        
            <PopoverPanel className={`${defaultPopupClasses} ${popupClassName}`}>
              {() => (
                <>
                  {showArrow && (
                    <div className={getArrowClasses()}>
                      <ArrowSvg />
                    </div>
                  )}
                  
                  {title && (
                    <h3 className="font-semibold text-lg mb-2 text-blue-900">
                      {title}
                    </h3>
                  )}
                  
                  {description && (
                    <p className="text-sm text-gray-800 leading-relaxed">
                      {description}
                    </p>
                  )}
                  
                  {/* Custom content */}
                  {children && (
                    <div className="text-gray-800 leading-relaxed">
                      {children}
                    </div>
                  )}
                  
                </>
              )}
            </PopoverPanel>
          </>
        )}
      </Popover>
    </div>
  );
}

// Export ArrowSvg for custom usage if needed
export { ArrowSvg };
