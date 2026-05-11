import clsx from "clsx";

interface ErrorProps {
  message: string;
  className?: string;
}

export default function Error({ message, className }: ErrorProps) {
  if (!message) return null;

  return (
    <div
      className={clsx(
        "rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100",
        className
      )}
    >
      {message}
    </div>
  );
}
