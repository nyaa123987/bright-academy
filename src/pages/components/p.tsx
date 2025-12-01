type ParagraphProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export default function P({ children, className = "", onClick }: ParagraphProps) {
  return (
    <p
      onClick={onClick}
      className={` text-base md:text-xl ${className}`}
    >
      {children}
    </p>
  );
}
