import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { LuArrowRight } from 'react-icons/lu';
import type { NavChild } from '@/types';

interface Props {
  item: NavChild | null;
  onClose: () => void;
}

export function NavDetailsModal({ item, onClose }: Props) {
  return (
    <Modal open={item !== null} onClose={onClose} title={item?.label ?? 'Navigation details'}>
      {item ? (
        <div className="nav-detail">
          <p className="nav-detail__intro">{item.description}</p>
          {item.points?.length ? (
            <ul className="nav-detail__points">
              {item.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          ) : null}
          <div className="modal__actions">
            <Button to={item.to} onClick={onClose} icon={<LuArrowRight />} magnetic={false}>
              Go to this page
            </Button>
            <Button variant="secondary" onClick={onClose} magnetic={false}>
              Close
            </Button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
