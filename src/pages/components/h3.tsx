type Heading3Props = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export default function H3({ children, className = "", onClick }: Heading3Props) {
  return (
    <h3
      onClick={onClick}
      className={` text-xl md:text-2xl font-semibold mb-3 ${className}`}
    >
      {children}
    </h3>
  );
}
