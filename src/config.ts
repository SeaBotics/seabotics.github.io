export const SITE = {
  title: "SeaBotics UiA",
  description: "Wiki page for documenting Seabotics' ASV family",
  defaultLanguage: "en_US",
  //twitter: "@jordienr",
  github: "SeaBotics",
  linkedin: "seabotics",
};

export const OPEN_GRAPH = {
  image: {
    src: "",
    alt: "",
  },
  twitter: "",
};

interface SidebarItem {
  header?: boolean;
  text: string;
  link?: string;
}

export class sidebar {
  items: SidebarItem[] = [];

  push(item: SidebarItem) {
    this.items.push(item);
  }

  getItems(): SidebarItem[] {
    return this.items;
  }

  clear() {
    this.items = [];
  }
}

export const SIDEBAR: SidebarItem[] = [
  { text: "Hugr Primus", header: true },
  { text: "Introduction", link: "/hugr/primus" },
];
