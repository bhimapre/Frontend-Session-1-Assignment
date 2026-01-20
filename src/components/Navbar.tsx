import { User } from "lucide-react";

function Navbar() {
    return (
        <nav className="bg-neutral-900 border-b border-neutral-800 px-4 py-3">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex item-center">
                    <div className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center bg-white">
                        <User className="w-8 h-8 bg-netural-900" />
                    </div>
                </div>
            </div>
        </nav>
    );
}
export default Navbar;