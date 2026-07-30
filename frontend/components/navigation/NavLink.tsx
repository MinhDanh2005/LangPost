interface Props {
  href: string;
  children: React.ReactNode;
}

export default function NavLink({ href, children }: Props) {
  return (
    <a
      href={href}
      className="text-sm font-medium text-zinc-600 transition hover:text-black"
    >
      {children}
    </a>
  );
}