export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description?: string;
  imageUrl: string;
}

export interface ArchiveItem {
  id: string;
  title: string;
  author: string;
  category: string;
  period: string;
  year: string;
  description: string;
  imageUrl: string;
  type: 'book' | 'manuscript';
}

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Dr. Eleanor Vance',
    role: 'CHIEF ARCHIVIST',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMonK1wnmc4f4kQt4lUvNjQTO0KUr1PGQtJEyQTGNBO5DMvNUULW46sYOfV-OgovGDhaimsz2CAMnAP6eeSTUiFAUgzUTRKtVz9ejFoF7gOBR3i7EYebJ4_EYWtyDFB2ijwkqgnZN4q_LPf094dlch6ad5nEn6mdwlwi5z_TmaEKXfppNEwJadfyym4PcLYG5-i6P00CJYKh-k5-BGJ9jTIA2TVZouoQgasRarnSqqKp7uYJYICaSAhuu7DGkyVjlTkJLOhVAhpCo',
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'DIRECTOR, DIGITAL COLLECTIONS',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9FiQ-ks9jxE-N8i_oAXWK81nAVfhlUQEvKDAhAGI1tDbMfZo6R53IVbzE-RwWO503Z1MOoYjBD7Rp7JILowNS-YR7GPeXyLWjuy6n8U53uJ3VDZSnP7wzND8hZzyVVnBohOUha6pCtUPYZZcdI34u8KlX0DOpQVlfcR3FR34utqYDadbAIOr_aAzRzH7dkCsu2O8Tpc_FPaXix9q-tqqOwg79CMungT3rC4lvYzqWItCrVj1Fv-BiKhLLZ6SyTjfpCKVrvJeltlw',
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    role: 'HEAD OF CONSERVATION',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDak6Tg0GKwQaAJzkf6Riz5oYg34Rww1t7oeWHImX6PkufkCDBy5mLYvzcfbav_uJiIMEvk2JLaaDnaZV9w33fKGgxD1YeTHlsy5Fgz0wtyo8TmkZNxuSOfLkhF0njebUvktKGXv-mQdoLrzMqV3Mj4MIGdjkiAc3ZL68GZyYSxcz63ghAACtyfTAJuMiTDxLeUfuttZ8_6yRr4xbDJWadXYin0kt8VgRI-N9N4eVm-7fV6SNGPMlcl-7NyxMnsAWEwerumQMA_JTk',
  },
  {
    id: '4',
    name: "David O'Connor",
    role: 'LEAD TECHNOLOGIST',
    description: 'David architects the robust backend systems that power the Seth Shri Surajmal Taparia E-Granthalay. His focus on sustainable data storage models and scalable search algorithms ensures seamless access to archival imagery.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0q0s1_UGoY_I9QDuCi9kRVGnTN5mfYSaoM6qzjAAxqCv_utHuQNq_WQJMb7qZgG64q4em24dfJ9qHILqW9FO8mN2AE9bu3INYTzXBjLKeFQ_JVL6q3czCcLnBiJE8u2hQ0rF-0PMklJIta-EoF3FVwILegwR454E0VMYOEa1VTPZEDi6FMHssPWxzjXruYi3-9H05l6OyIyvvxGMCoXWWWBPf6fa43_WieHlyt5Ydtr_FCybx3XUa0KxPBEhTMg73hKJTU39N6b0',
  },
  {
    id: '5',
    name: 'Dr. Amina Rossi',
    role: 'INSTITUTIONAL PARTNER LIAISON',
    description: "Dr. Rossi coordinates with universities and museums to expand the archive's breadth. Her diplomatic approach is instrumental in securing rare collections for public digital access.",
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYj9fhrsVbjHO83axM9X15idjHKCwdcY5HUWyix_Yjihu1gaRKd16hAWQygF0V_tW55szexU5sExG0p9bA60JSFd2yYjdVksCJMk4WnW5QQkSGULXswC4zTGT7EQUZEtTUtQ4rNZMO-XKJfXib6Px3k4Pue7omvFQnlDOxeAw3ThLLu6k5DDuYccCX_gk3oVe-byxsJIpQfSa6B9QA_ozNHkaxzAfwFoWSBbRJPt_23TSiXAo7kAGkw1RoPnY029p23k_7Bbz0NS0',
  }
];

export const archiveItems: ArchiveItem[] = [
  {
    id: '1',
    title: 'The Republic',
    author: 'Plato',
    category: 'Philosophy',
    period: 'ANCIENT GREECE',
    year: 'c. 375 BC',
    description: 'A foundational work of Western philosophy, exploring justice, the order and character of the just city-state, and the just man.',
    imageUrl: 'https://images.unsplash.com/photo-1588665046200-aae2e70e5d12?auto=format&fit=crop&q=80&w=800',
    type: 'book'
  },
  {
    id: '2',
    title: 'Elements',
    author: 'Euclid',
    category: 'Mathematics',
    period: 'ANCIENT GREECE',
    year: 'c. 300 BC',
    description: 'A mathematical treatise consisting of 13 books which served as the main textbook for teaching mathematics from the time of its publication.',
    imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
    type: 'book'
  },
  {
    id: '3',
    title: 'Al-Qanun fi al-Tibb',
    author: 'Avicenna',
    category: 'Medicine',
    period: 'ISLAMIC GOLDEN AGE',
    year: '1025 AD',
    description: 'The Canon of Medicine remained a standard medical authority in Europe and the Islamic world until the 18th century.',
    imageUrl: 'https://images.unsplash.com/photo-1585860718503-455bda74377b?auto=format&fit=crop&q=80&w=800',
    type: 'manuscript'
  },
  {
    id: '4',
    title: 'Principia Mathematica',
    author: 'Isaac Newton',
    category: 'Physics',
    period: 'RENAISSANCE ENGLAND',
    year: '1687 AD',
    description: 'States Newton\'s laws of motion and his law of universal gravitation, forming the foundation of classical mechanics.',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    type: 'book'
  },
  {
    id: '5',
    title: 'De Revolutionibus',
    author: 'Copernicus',
    category: 'Science',
    period: 'RENAISSANCE POLAND',
    year: '1543 AD',
    description: 'The seminal work on the heliocentric theory, marking the beginning of the scientific revolution.',
    imageUrl: 'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&q=80&w=800',
    type: 'book'
  },
  {
    id: '6',
    title: 'Meditations',
    author: 'Marcus Aurelius',
    category: 'History',
    period: 'IMPERIAL ROME',
    year: 'c. 180 AD',
    description: 'A series of personal reflections and private notes on Stoic philosophy by the Roman Emperor.',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-e513176f20b5?auto=format&fit=crop&q=80&w=800',
    type: 'manuscript'
  },
  {
    id: '7',
    title: 'First Folio',
    author: 'William Shakespeare',
    category: 'Literature',
    period: 'ELIZABETHAN ENGLAND',
    year: '1623 AD',
    description: 'The first collected edition of Shakespeare\'s plays, published seven years after his death.',
    imageUrl: 'https://images.unsplash.com/photo-153ce0bb76bf8-55a297e59bc7?auto=format&fit=crop&q=80&w=800',
    type: 'book'
  },
  {
    id: '8',
    title: 'Summa Theologica',
    author: 'Thomas Aquinas',
    category: 'Philosophy',
    period: 'MEDIEVAL ITALY',
    year: 'c. 1274 AD',
    description: 'An instructional guide for theology students, and a compendium of all of the main theological teachings of the Catholic Church.',
    imageUrl: 'https://images.unsplash.com/photo-1555679427-1f6dfcce943b?auto=format&fit=crop&q=80&w=800',
    type: 'manuscript'
  },
  {
    id: '9',
    title: 'The Rihla',
    author: 'Ibn Battuta',
    category: 'Exploration',
    period: 'ISLAMIC WORLD',
    year: '1355 AD',
    description: 'A travelogue detailing the extensive journeys of Ibn Battuta across the medieval world.',
    imageUrl: 'https://images.unsplash.com/photo-1601314167099-232775bbabeb?auto=format&fit=crop&q=80&w=800',
    type: 'manuscript'
  },
  {
    id: '10',
    title: 'Ab Urbe Condita',
    author: 'Livy',
    category: 'History',
    period: 'ANCIENT ROME',
    year: 'c. 27 BC',
    description: 'A monumental history of ancient Rome, written in Latin, covering the period from the foundation of the city.',
    imageUrl: 'https://images.unsplash.com/photo-1587588354456-ae376af71a25?auto=format&fit=crop&q=80&w=800',
    type: 'manuscript'
  },
  {
    id: '11',
    title: 'On the Origin of Species',
    author: 'Charles Darwin',
    category: 'Science',
    period: 'VICTORIAN ENGLAND',
    year: '1859 AD',
    description: 'Considered to be the foundation of evolutionary biology, introducing the scientific theory that populations evolve.',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800',
    type: 'book'
  },
  {
    id: '12',
    title: 'Epistulae Morales',
    author: 'Seneca',
    category: 'Philosophy',
    period: 'IMPERIAL ROME',
    year: 'c. 65 AD',
    description: 'A collection of 124 letters Seneca wrote at the end of his life, providing ethical advice.',
    imageUrl: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800',
    type: 'manuscript'
  }
];
