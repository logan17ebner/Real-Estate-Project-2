import { cn } from '@/lib/utils';

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn('w-full rounded-xl border border-[#d5cebe] bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent/20', props.className)} />;
}
