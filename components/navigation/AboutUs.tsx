import Link from 'next/link';

export default function AboutUsLink() {
  return (
    <Link 
      href="/about" 
      className="text-gray-600 hover:text-blue-600 transition-colors"
    >
      About Us
    </Link>
  );
}
