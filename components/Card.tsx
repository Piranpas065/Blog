type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`border border-gray-700 rounded-lg p-4 hover:border-gray-500 transition ${className}`}>
      {children}
    </div>
  );
}