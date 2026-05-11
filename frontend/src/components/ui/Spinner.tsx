import clsx from "clsx";

interface SpinnerProps {
  size?: number;
  className?: string;
}

const Spinner = ({ size = 24, className }: SpinnerProps) => {
  return (
    <div
      className={clsx(
        "animate-spin rounded-full border-2 border-white/20 border-t-white",
        className
      )}
      style={{
        width: size,
        height: size,
      }}
    />
  );
};

export default Spinner;