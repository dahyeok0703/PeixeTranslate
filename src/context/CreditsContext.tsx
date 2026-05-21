import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { INITIAL_CREDITS, USED_THIS_MONTH } from '../data/creditRules';
import ChargeModal from '../components/ChargeModal';
import Toast from '../components/Toast';

type CreditsContextValue = {
  balance: number;
  usedThisMonth: number;
  openChargeModal: () => void;
  closeChargeModal: () => void;
  addDemoCredits: (amount: number) => void;
  showToast: (message: string) => void;
};

const CreditsContext = createContext<CreditsContextValue | null>(null);

export function CreditsProvider({ children }: { children: ReactNode }) {
  const [balance, setBalance] = useState(INITIAL_CREDITS);
  const [usedThisMonth] = useState(USED_THIS_MONTH);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const openChargeModal = useCallback(() => setModalOpen(true), []);
  const closeChargeModal = useCallback(() => setModalOpen(false), []);

  const addDemoCredits = useCallback(
    (amount: number) => {
      setBalance((b) => b + amount);
      showToast('데모 크레딧이 추가되었습니다.');
    },
    [showToast],
  );

  const value = useMemo<CreditsContextValue>(
    () => ({
      balance,
      usedThisMonth,
      openChargeModal,
      closeChargeModal,
      addDemoCredits,
      showToast,
    }),
    [
      balance,
      usedThisMonth,
      openChargeModal,
      closeChargeModal,
      addDemoCredits,
      showToast,
    ],
  );

  return (
    <CreditsContext.Provider value={value}>
      {children}
      <ChargeModal
        open={modalOpen}
        onClose={closeChargeModal}
        onAddDemoCredits={(amount) => {
          addDemoCredits(amount);
          closeChargeModal();
        }}
      />
      <Toast message={toast} />
    </CreditsContext.Provider>
  );
}

export function useCredits(): CreditsContextValue {
  const ctx = useContext(CreditsContext);
  if (!ctx) throw new Error('useCredits must be used inside CreditsProvider');
  return ctx;
}
