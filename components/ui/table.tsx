export const Table = ({ children }: { children: React.ReactNode }) => (
  <div className='overflow-hidden rounded-xl border border-[#d9d2c5]'>
    <table className='w-full text-sm'>{children}</table>
  </div>
);

export const TH = ({ children }: { children: React.ReactNode }) => (
  <th className='bg-[#f2eee3] px-4 py-3 text-left font-semibold text-[#334336]'>{children}</th>
);

export const TD = ({ children }: { children: React.ReactNode }) => (
  <td className='border-t border-[#ece7da] px-4 py-3 text-[#37443b]'>{children}</td>
);
