import Link from 'next/link';

const Header = () => {
  return (
    <header className="w-full bg-blue-100 flex items-center justify-between px-8 py-4">
      <div className="">
        <Link href="/">
          <h2 className="text-xl font-bold">GrabGo</h2>
        </Link>
      </div>
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </div>
    </header>
  );
};

export default Header;
