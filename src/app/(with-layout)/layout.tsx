
// components
import { AppSidebar } from "@/components/shared/app-sidebar"
import { SearchInput } from "@/components/shared/search-input"
import { Button } from "@/components/ui/button"

// shadcn
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { LogIn } from "lucide-react"

// next
import Link  from "next/link"


type LayoutProps = {
    children: React.ReactNode
}

export default function Layout({children}: LayoutProps) {
    return (
        <>
            <SidebarProvider>
                <AppSidebar />
                <SidebarInset>
                    <header className="flex h-[70px] shrink-0 border-b items-center px-6 justify-between gap-2">
                        <div className="flex-1 flex items-center gap-4">
                            <SidebarTrigger className="flex md:hidden -ml-1"/>
                            <SearchInput />
                        </div>

                        <Link href="/auth/sign-in">
                            <Button size="sm">
                                <LogIn/>
                                Entrar
                            </Button>
                        </Link>
                    </header>
                    <main className="flex flex-1 flex-col gap-6 overflow-auto">
                        {children}                    
                    </main>
                </SidebarInset>                
            </SidebarProvider>
        </>
    )
}

 // A função SideBarInset é posicionar, alinhar e ajustar automaticamente o conteúdo principal da aplicação para ficar ao lado da barra lateral, com espaçamento apropriado — garantindo que tudo fique alinhado:

 // SidebarTrigger, componente responsável por abrir e fechar a sidebar de forma controlada. Ele funciona como um botão interativo que altera o estado de visibilidade da Sidebar, geralmente usado quando a sidebar está no modo colapsável (variant="inset" ou variant="default" com colapso habilitado).
