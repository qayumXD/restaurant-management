interface StatusBadgeProps {
  status: string;
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'completed':
    case 'ready':
      return 'bg-emerald-500';
    case 'preparing':
      return 'bg-blue-500';
    case 'pending':
      return 'bg-amber-500';
    case 'cancelled':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border bg-muted/20 text-xs font-medium text-muted-foreground whitespace-nowrap">
      <span className={`w-1.5 h-1.5 rounded-full ${getStatusColor(status)}`} />
      {status}
    </div>
  );
}
