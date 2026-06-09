import { FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-pink-500 text-white py-6 text-center">
            <div className="flex justify-center gap-6 text-2xl mb-3">
                <FaInstagram />
                <FaTwitter />
                <FaWhatsapp />
            </div>

            <p>Made with Love by Quintha</p>
        </footer>
    );
}