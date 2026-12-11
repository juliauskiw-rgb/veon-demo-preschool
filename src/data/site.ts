// Facts for the homepage: only from veon/client.json (ids in comments). Nothing here is invented.
export interface Location {
  id: string;
  name: string;            // C-004
  address: string;         // company.contacts.addresses
  street: string;
  phone: string;           // company.contacts.phones (text = tel:)
  tel: string;
  form: string;            // company.contacts.forms (Google Forms registration)
}

export const brand = {
  name: "Яскрава доШкола",
  nameEn: "Bright Preschool",
  slogan: "Ми творимо яскраве дитинство", // company.positioning
  hours: "08:30–19:30",                    // C-006
  adaptation: "08:30–13:00",               // C-006
  email: "bright@preschool.com.ua",        // company.contacts.emails[0]
  instagram: "https://www.instagram.com/bright_preschool/",       // socials[0], C-016
  facebook: "https://www.facebook.com/brightpreschool.com.ua/",   // socials[1], C-016
};

// Number binding per location as on the client's current site text (C-014); to be confirmed by the client (I-001).
export const locations: Location[] = [
  {
    id: "novyi-lviv",
    name: "Новий Львів",
    address: "м. Львів, вул. Запорізька, 19",
    street: "вул. Запорізька, 19",
    phone: "+38 (097) 291 63 05",
    tel: "+380972916305",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSfFIRtqf7wjLrpcw5EOaVVKfn_C1r8NaSOunDeiIx2oCG4Vsg/viewform",
  },
  {
    id: "zymna-voda",
    name: "Зимна Вода",
    address: "с. Зимна Вода, вул. Князя Святослава, 22",
    street: "вул. Князя Святослава, 22",
    phone: "+38 (067) 208 89 38",
    tel: "+380672088938",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSdxCJlbYvKLpnpaZuPXe3n-KnCaAE3Msv6eq0e3ZdFZUfNVPQ/viewform",
  },
];

export const nav = [
  { href: "#programa", label: "Програма" },
  { href: "#bezpeka", label: "Безпека" },
  { href: "#komanda", label: "Команда" },
  { href: "#vartist", label: "Вартість" },
  { href: "#zakhysnykam", label: "Родинам Захисників" },
  { href: "#kontakty", label: "Контакти" },
];

export const faq = [
  {
    q: "Для дітей якого віку садочок?",
    a: "Для дітей від 2 до 6 років. У садочку 4 вікові групи повного дня, у кожній 12–15 дітей і 2 вихователі.",
  },
  {
    q: "Який графік роботи?",
    a: "Садочок працює з 08:30 до 19:30.",
  },
  {
    q: "Як проходить адаптація?",
    a: "Перший місяць адаптаційний: дитина відвідує садочок з 08:30 до 13:00.",
  },
  {
    q: "Чим годують дітей?",
    a: "Харчування 5-разове і збалансоване, із сезонними фруктовими перекусами. Щодня діти гуляють на свіжому повітрі.",
  },
  {
    q: "Чи є укриття?",
    a: "Так. Також є відеоспостереження, пожежна та охоронна сигналізація, а будівлі садочка мають власну огороджену територію.",
  },
  {
    q: "Скільки коштує і як записатися?",
    a: "Вартість відвідування і вступний внесок уточнюйте за телефоном обраної локації: Новий Львів — +38 (097) 291 63 05, Зимна Вода — +38 (067) 208 89 38. Для запису також можна заповнити анкету реєстрації вашої локації в Google Forms.",
  },
];
