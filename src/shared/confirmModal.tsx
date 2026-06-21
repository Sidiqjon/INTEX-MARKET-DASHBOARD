import { useState, useCallback } from 'react';
import { Modal } from 'antd';
import { ExclamationCircleFilled } from '@ant-design/icons';

interface ConfirmState {
  title: string;
  content?: string;
  okText?: string;
  cancelText?: string;
  onConfirm: () => void;
}

export const useConfirm = () => {
  const [state, setState] = useState<ConfirmState | null>(null);
  const [open, setOpen] = useState(false);

  const confirm = useCallback((options: ConfirmState) => {
    setState(options);
    setOpen(true);
  }, []);

  const handleOk = () => {
    state?.onConfirm();
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
  };

  const ConfirmModal = (
    <Modal
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      title={
        <span>
          <ExclamationCircleFilled style={{ color: '#00979D', marginRight: 8 }} />
          {state?.title}
        </span>
      }
      okText={state?.okText || 'Yes'}
      cancelText={state?.cancelText || 'Cancel'}
      centered
      okButtonProps={{
        style: {
          backgroundColor: '#00979D',
          borderColor: '#00979D',
          borderRadius: 999,
          fontWeight: 500,
        },
      }}
      cancelButtonProps={{
        style: { borderRadius: 999, fontWeight: 500 },
      }}
    >
      {state?.content}
    </Modal>
  );

  return { confirm, ConfirmModal };
};