import { Inbox } from 'lucide-react';

export default function EmptyState({ message = "Nothing here yet" }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-orbit-muted gap-3">
      <Inbox size={40} />
      <p className="text-sm">{message}</p>
    </div>
  );
}
