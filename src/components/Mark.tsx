type MarkProps = {
  size?: number;
  dark?: boolean;
  className?: string;
  title?: string;
};

/** The Cinetic mark: a zoetrope ring with two frames and an azure caret. */
export function Mark({ size = 28, dark = false, className, title }: MarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path
        d="M71.73 76.77 A40 40 0 0 1 6.05 32.47 L21.33 39.92 A23 23 0 0 0 59.09 65.39 Z"
        fill={dark ? "#FCFDFE" : "#0D1012"}
      />
      <path
        d="M13.23 22.21 A40 40 0 0 1 36.43 10.39 L38.80 27.22 A23 23 0 0 0 25.46 34.02 Z"
        fill="#D8413C"
      />
      <path
        d="M48.95 10.61 A40 40 0 0 1 71.73 23.23 L59.09 34.61 A23 23 0 0 0 45.99 27.35 Z"
        fill="#11938C"
      />
      <rect x="84" y="6" width="14" height="88" rx="7" fill="#0574C7" />
    </svg>
  );
}
