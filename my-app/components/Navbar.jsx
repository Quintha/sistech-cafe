import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-4 px-6 border-b bg-white">
        <h1 className="font-bold text-pink-500">
            SISTECH CAFE    
        </h1>

        <div className="flex items-center gap-6 text-black">
            <Link href="menu">Menu</Link>

            <Link href="about">
            About Us
            </Link>

            <Link href="promo">
            Promo
            </Link>

            <Link 
            href="/login"
            className="bg-pink-500 text-white px-4 py-2 rounded"
            >
            Login
            </Link>
        </div>
    </nav>
  );
}