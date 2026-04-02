import Link from "next/link";

export default function Button({ children, href, className = "", onClick, ...props }) {
  // Utilizing the global `.gradient-btn` which holds the Inter, 14px, 20px LH, 500 wght rules
  const baseClasses = "gradient-btn"; 

  if (href) {
    return (
      <Link href={href} className={`${baseClasses} ${className}`} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button 
      className={`${baseClasses} ${className}`} 
      onClick={onClick} 
      {...props}
    >
      {children}
    </button>
  );
}
