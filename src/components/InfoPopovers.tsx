import InfoPopover from './InfoPopover';
import { infoPopoverData } from '../config/infoPopoverConfig';

interface InfoPopoversProps {
  className?: string;
}

const InfoPopovers: React.FC<InfoPopoversProps> = ({ className = '' }) => {
  return (
    <div className={`info-popovers-container ${className}`}>
      {infoPopoverData.map((popoverConfig) => (
        <InfoPopover key={popoverConfig.id} config={popoverConfig} />
      ))}
    </div>
  );
};

export default InfoPopovers;
