export default function Navbar(){
    return(
        <nav className="flex justify-between items-center p-6 border-b">
            <h1 className="text-2xl font-bold">
                Deutsch Nepal
            </h1>
            <div className="space-x-4">
                <a href="/login">Login</a>
                <a href="/register">Register</a>
            </div>
        </nav>
    );
}