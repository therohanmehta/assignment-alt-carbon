import React from 'react';
import HeadlessUIPopover from './HeadlessUIPopover';
import InfoIcon from './InfoIcon';
import type { InfoPopoverConfig } from '../config/infoPopoverConfig';

interface InfoPopoverProps {
  config: InfoPopoverConfig;
}

const InfoPopover: React.FC<InfoPopoverProps> = ({ config }) => {
  return (
    <HeadlessUIPopover
      className={config.className}
      triggerClassName="rounded-full"
      showArrow={false}
      position={config.position}
      popupClassName="bg-white"
      ariaLabel={config.ariaLabel}
      trigger={({ open }) => <InfoIcon isOpen={open} />}
    >
      <div className="text-gray-800 ">
        {config.content}
      </div>
    </HeadlessUIPopover>
  );
};

export default InfoPopover;
