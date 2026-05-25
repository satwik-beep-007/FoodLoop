interface Props {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  variant?: 'outline' | 'solid';
}

export function QuantityControl({ quantity, onIncrease, onDecrease, variant = 'outline' }: Props) {
  const base = variant === 'solid'
    ? 'flex items-center border-2 border-emerald-700 rounded-lg overflow-hidden'
    : 'flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white';

  const btnClass = variant === 'solid'
    ? 'w-9 h-9 flex items-center justify-center text-emerald-800 hover:bg-emerald-50 transition-colors font-bold text-lg'
    : 'w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors text-lg';

  const numClass = variant === 'solid'
    ? 'w-9 h-9 flex items-center justify-center font-semibold text-gray-900 text-sm bg-white'
    : 'w-8 h-8 flex items-center justify-center font-semibold text-gray-900 text-sm';

  return (
    <div className={base}>
      <button onClick={onDecrease} className={btnClass}>−</button>
      <span className={numClass}>{quantity}</span>
      <button onClick={onIncrease} className={btnClass}>+</button>
    </div>
  );
}
