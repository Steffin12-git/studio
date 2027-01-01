import { socialLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="page flex flex-wrap items-center justify-between gap-4 py-8 pr-24 text-sm text-muted-foreground sm:pr-28">
        <p>&copy; {new Date().getFullYear()} Steffin Thomas</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {socialLinks.map((link) => (
            <li key={link.name}>
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground hover:underline">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
