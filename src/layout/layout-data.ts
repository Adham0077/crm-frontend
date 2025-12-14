import { Home, Search, Settings, Group, Users, User } from "lucide-react";

export const links = {
  admin: [
    {
      title: "Home",
      url: "/app/admin",
      icon: Home,
    },
    {
      title: "Teachers",
      url: "/app/admin/teachers",
      icon: Users,
    },
    {
      title: "Groups",
      url: "/app/admin/groups",
      icon: Group,
    },
    {
      title: "Search",
      url: "#",
      icon: Search,
    },
    {
      title: "Settings",
      url: "/app/admin/settings",
      icon: Settings,
    },
  ],
  teacher: [
    {
      title: "My Groups",
      url: "/app/teacher",
      icon: Group,
    },
    {
      title: "My Students",
      url: "/app/teacher/students",
      icon: Users,
    },
    {
      title: "Profile",
      url: "/app/teacher/profile",
      icon: User,
    },
  ],
};
