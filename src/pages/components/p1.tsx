type ParagraphProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export default function P1({ children, className = "", onClick }: ParagraphProps) {
  return (
    <p
      onClick={onClick}
      className={` text-sm md:text-base ${className}`}
    >
      {children}
    </p>
  );
}
