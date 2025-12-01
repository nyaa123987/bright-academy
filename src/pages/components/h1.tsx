type Heading2Props = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export default function H2({ children, className = "", onClick }: Heading2Props) {
  return (
    <h2
      onClick={onClick}
      className={` text-3xl md:text-4xl font-semibold mb-5 text-center ${className}`}
    >
      {children}
    </h2>
  );
}
