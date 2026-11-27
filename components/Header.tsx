import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-sage ">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/">
          <h1 className="text-2xl font-bold">SavvyWithBirth</h1>
        </Link>
        <div className="flex items-center gap-4">
          <nav>
            <ul className="flex items-center gap-4">
              <li>
                <Link
                  className="link-underline"
                  href="/services"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  className="link-underline"
                  href="/about"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  className="link-underline"
                  href="/packages"
                >
                  Packages
                </Link>
              </li>
              <li>
                <Link className="link-underline" href="/faq">
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>
          <button className="bg-ink text-white px-4 py-2 rounded-full">
            Book a free call
          </button>
        </div>
      </div>
    </header>
  );
}
