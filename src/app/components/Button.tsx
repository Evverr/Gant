interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export function Button({ children, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-white px-10 py-3 rounded-xl font-['Inter'] text-[#454545] text-lg sm:text-2xl transition-transform hover:scale-105 active:scale-95 shadow-sm"
    >
      {children}
    </button>
  );
}
