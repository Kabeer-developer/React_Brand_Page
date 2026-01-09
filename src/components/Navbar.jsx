
function Navbar() {
    return(
    <nav className="flex justify-between align-baseline mx-10 font-bold">
        <div>
            <img src="/logo.webp" className="h-10" alt="logo"></img>
        </div>
        <div>
            <ul className="flex justify-between gap-x-8 cursor-pointer">
                <li href="#" className="cursor-pointer">Menu</li>
                <li href="#" className="cursor-pointer">Location</li>
                <li href="#" className="cursor-pointer">About</li>
                <li href="#" className="cursor-pointer">Contact</li>
            </ul>
        </div>
        <div>
            <button className="cursor-pointer border px-4 py-1 text-white bg-red-500">Login</button>
        </div>
    </nav>);
}

export default Navbar