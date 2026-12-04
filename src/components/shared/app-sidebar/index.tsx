// shadcn
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "@/components/ui/sidebar"

// next
import Link  from "next/link"
import Logo from "@/app/assets/logo.svg"
import LogoIcon from "@/app/assets/logo-icon.svg"

// menu
import  NavItems  from "./nav-items"
import  NavUser  from "./nav-user"

type AppSidebarProps = React.ComponentProps<typeof Sidebar>

export const AppSidebar = ({...props}: AppSidebarProps) => {
    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader className="py-4">
                <Link href="/">
                    <Logo className="w-full max-w-[150px] mx-auto pt-3 sm:hidden group-data-[state=expanded]:block"/>
                    <LogoIcon className="w-full max-w-[20px] mx-auto pt-3 hidden group-data-[state=collapsed]:block"/>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                {/*NAVITEMS */}
                <NavItems/>
            </SidebarContent>
            <SidebarFooter>
                {/*NAVUSER */}
                <NavUser/>
            </SidebarFooter>            
            <SidebarRail/>  {/*Componente que faz com que o Sidebar seja aberto pela barrinha horizontal exemplificada no shadcn/Sidebar */}         
        </Sidebar>
    )
}

// É uma pequena “rail” (trilho) posicionada na borda lateral da sidebar (esquerda ou direita), normalmente uma aba fina com um indicador visual.
//Ao clicar nela, aciona a função toggleSidebar() do SidebarProvider, promovendo a troca de estado da sidebar (expandida ↔ colapsada)
