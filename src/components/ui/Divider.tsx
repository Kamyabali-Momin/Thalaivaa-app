export interface DividerProps {
  label: string;
}

export function Divider({ label }: DividerProps) {
  return (
    <div className="flex items-center gap-3 px-4 my-4">
      <span className="h-[1px] flex-1 bg-line" />
      <span className="text-section uppercase text-ink-500 whitespace-nowrap">{label}</span>
      <span className="h-[1px] flex-1 bg-line" />
    </div>
  );
}
