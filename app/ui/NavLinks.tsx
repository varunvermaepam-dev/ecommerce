"use client";

import {
  DocumentDuplicateIcon,
  HomeIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/dashboard", icon: HomeIcon },
  {
    name: "Invoices",
    href: "/dashboard/invoices",
    icon: DocumentDuplicateIcon,
  },
  { name: "Customers", href: "/dashboard/customers", icon: UserGroupIcon },
];

const NavLinks = () => {
  const pathname = usePathname();
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
       return ( <Link
          key={link.name}
          href={link.href}
          className={clsx("flex h-8 rounded border border-stone-500 ", { " text-violet-500 border-violet-500 ": pathname === link.href })}
        >
          <LinkIcon />
          <p className="hidden md:block">{link.name}</p>
        </Link>);
      })}
    </>
  );
};


export default NavLinks;