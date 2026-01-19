import Link from 'next/link';

export default function TBAwarenessLink() {
  return (
    <Link 
      href="/awareness" 
      className="text-gray-600 hover:text-blue-600 transition-colors"
    >
      TB Awareness
    </Link>
  );
}
