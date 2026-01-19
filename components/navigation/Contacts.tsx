import Link from 'next/link';

export default function ContactsLink() {
  return (
    <Link 
      href="/contact" 
      className="text-gray-600 hover:text-blue-600 transition-colors"
    >
      Contacts
    </Link>
  );
}
