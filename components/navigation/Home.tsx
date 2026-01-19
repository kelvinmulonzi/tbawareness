import Link from 'next/link';

export default function HomeLink() {
  return (
    <Link 
      href="/" 
      className="text-gray-600 hover:text-blue-600 transition-colors"
    >
      Home
    </Link>
  );
}
