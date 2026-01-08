export const menuItems = [
  { 
    id: 1, title: "Home", link: "/",
  },
  { id: 2, title: "Services",
    submenu: [
      {
        id: 1, title: "Web design", link: "/web-design",
      },
      { 
        id: 2, title: "Web development", 
        submenu: [
          { 
            id: 1, title: "Frontend", link: "/frontend",
          },
          { 
            id: 2, title: "Backend",
            submenu: [
              { id: 1, title: "NodeJs", link: "/nodejs",},
              { id: 2, title: "PHP", link: "/php",}
            ]
          }
        ]
      },
      {
        id: 3, title: "SEO", link: "/seo",
      }
    ]
  },
  { 
    id: 3, title: "About Us",
    submenu: [
      {
        id: 1, title: "Who we are", link: "/who-we-are",
      },
      {
        id: 2, title: "Our Mission", link: "/our-mission",
      },
    ]
  },
]