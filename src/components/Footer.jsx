import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © 2026 BlueStore Product Showcase. All rights reserved.
        </p>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/brands">Brands</Link>
          <Link href="/categories">Categories</Link>
        </div>
      </div>
    </footer>
  );
}