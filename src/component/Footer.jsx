

export default function Footer() {
  const date = new Date().getFullYear();
  return (
       <footer className="mt-auto bg-black text-white text-center py-2">&copy; {date} <a href="www.google.com" className="underline text-gray-400">React</a> All Right Reserved</footer>
  );
}