import Link from "next/link";
import { lusitana } from "./ui/fonts";
import PageHeading from "./ui/PageHeading";


export default function Home() {
  return (

    <main className="min-h-screen">
    
     <header>
      <PageHeading pageName="HOME PAGE"/>
      <nav className="flex justify-between m-2 bg-violet-100 p-2 rounded ">
        < figure className={`${lusitana.className} text-xl font-bold`}>
          <figcaption>Logo</figcaption>
        </figure>
        <ul className="flex gap-2 ">
          <li>
            <Link href={'/products'}>Products</Link>
          </li>
                    <li>
            <Link href={'/dashboard'}>Dashboard</Link>
          </li>
          <li>
            <Link href={'/login'}>Login</Link>
          </li>
        </ul>
      </nav>
     </header>


    </main>
  );
}
