import { useState } from 'preact/hooks';

export default function NavToggle() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div class="md:hidden">
      <button
        class="text-white focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {isOpen && (
        <ul class="mt-4 space-y-2 font-medium text-white bg-blue-500 p-4 rounded shadow">
          <li><a href="/" class="block hover:text-blue-100">Home</a></li>
          <li><a href="/about" class="block hover:text-blue-100">About</a></li>
          <li><a href="/charities" class="block hover:text-blue-100">Charities</a></li>
          <li><a href="/contact" class="block hover:text-blue-100">Contact</a></li>
        </ul>
      )}
    </div>
  );
}
