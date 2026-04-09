export function MetricCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className='panel'>
      <p className='text-xs uppercase tracking-[0.14em] text-[#6d7866]'>{label}</p>
      <p className='mt-2 text-2xl font-semibold'>{value}</p>
      {sub && <p className='mt-1 text-xs text-[#5f6b59]'>{sub}</p>}
    </div>
  );
}
