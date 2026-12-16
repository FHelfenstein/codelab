// shadcn
import { getPurchasedCourses } from '@/actions/courses';
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { queryKeys } from '@/constants/query-keys';
import { Separator } from '@radix-ui/react-separator';
import { useQuery } from '@tanstack/react-query';

// icons - react lucide
import {
  BookOpen,
  BookUp2,
  ChartArea,
  MessageCircle,
  SquareDashedBottomCode,
  Trophy,
  Users,
} from 'lucide-react';

import Link from 'next/link';

// criando tipagem do NavItem
type NavItemProps = {
  label: string;
  path: string;
  icon: React.ElementType;
};

const NavItems = () => {
  {
    /**Aqui pegamos om perfil do usuário se Admin ou Normal */
  }
  //const isAdmin = user?.publicMetadata?.role === "admin";

  const isAdmin = true;

  const { data: purchasedCourses } = useQuery({
    queryKey: queryKeys.purchasedCourses,
    queryFn: () => getPurchasedCourses(),
  });

  const navItems: NavItemProps[] = [
    {
      label: 'Cursos',
      path: '/',
      icon: SquareDashedBottomCode,
    },
    ...(!!purchasedCourses?.length
      ? [
          {
            label: 'Meus Cursos',
            path: '/my-courses',
            icon: BookUp2,
          },
        ]
      : []),
    {
      label: 'Ranking',
      path: '/ranking',
      icon: Trophy,
    },
  ];

  const adminNavItems: NavItemProps[] = [
    {
      label: 'Estatísticas',
      path: '/admin',
      icon: ChartArea,
    },
    {
      label: 'Gerenciar Cursos',
      path: '/admin/courses',
      icon: BookOpen,
    },
    {
      label: 'Gerenciar Usuários',
      path: '/admin/users',
      icon: Users,
    },
    {
      label: 'Gerenciar Comentários',
      path: '/admin/comments',
      icon: MessageCircle,
    },
  ];

  function renderNavItems(items: NavItemProps[]) {
    return items.map(item => (
      <SidebarMenuItem key={item.label}>
        <SidebarMenuButton asChild tooltip={item.label}>
          <Link href={item.path}>
            <item.icon className='text-primary group-data-[collapsible=icon]:text-white hover:text-primary transition-all' />
            <span>{item.label}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ));
  }

  return (
    <SidebarGroup>
      <SidebarMenu>
        {renderNavItems(navItems)}

        {isAdmin && (
          <>
            <Separator className='my-2' />

            {renderNavItems(adminNavItems)}
          </>
        )}
      </SidebarMenu>
    </SidebarGroup>
  );
};

export default NavItems;
