import Link from "next/link"
import { ReactNode } from "react"
import PageHeading from "../ui/PageHeading";
import NavLinks from "../ui/NavLinks";

const DashboardLayout = ({children} : {children : ReactNode}) => {
    return <main>
         <header >
        <PageHeading pageName="DASHBOARD PAGE"/>

        <nav className="flex m-2 gap-2">
            <NavLinks />
        </nav>

        </header>
        {children}
    </main>
}

export default DashboardLayout;