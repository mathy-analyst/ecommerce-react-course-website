const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    description:
      "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 249.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    description:
      "Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone notifications. Water-resistant design.",
  },
  {
    id: 3,
    name: "Laptop Stand",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    description:
      "Ergonomic aluminum laptop stand that improves posture and workspace organization. Adjustable height and angle.",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=500&fit=crop",
    description:
      "RGB backlit mechanical keyboard with Cherry MX switches. Perfect for gaming and typing enthusiasts.",
  },
  {
    id: 5,
    name: "USB-C Hub",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500&h=500&fit=crop",
    description:
      "Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader. Expand your laptop connectivity.",
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    description:
      "Ergonomic wireless mouse with precision tracking and long battery life. Comfortable for extended use.",
  },
  {
    id: 7,
    name: "Monitor Stand",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=500&fit=crop",
    description:
      "Dual monitor stand with adjustable height and tilt. Frees up desk space and improves ergonomics.",
  },
  {
    id: 8,
    name: "Webcam HD",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=500&fit=crop",
    description:
      "1080p HD webcam with auto-focus and built-in microphone. Ideal for video calls and streaming.",
  },
  {
    id: 9,
    name: "Appareil Photo Vintage",
    price: 549.00,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=500",
    description: "Un look rétro allié à une technologie numérique moderne pour des clichés uniques."
  },
  {
    id: 10,
    name: "Casque Audio Premium",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=500",
    description: "Qualité sonore haute fidélité avec coussinets en cuir pour un confort longue durée."
  },
  {
    id: 11,
    name: "Smartphone Nova",
    price: 799.99,
    image: "https://picsum.photos/id/160/400/300",
    description: "Smartphone moderne avec caméra haute définition et grande autonomie."
  },
  {
    id: 12,
    name: "Plante d'Intérieur (Monstera)",
    price: 28.00,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=500",
    description: "Apportez une touche de nature à votre salon avec cette plante facile d'entretien."
  },
  {
    id: 13,
    name: "4K Monitor",
    price: 399.99,
    image: "https://picsum.photos/id/1033/400/300",
    description: "Écran 4K UHD idéal pour le travail, le design et le gaming."
  },
  {
    id: 14,
    name: "Laptop Pro X",
    price: 1299.99,
    image: "https://picsum.photos/id/180/400/300",
    description: "Ordinateur portable puissant avec écran haute résolution et processeur rapide."
  },
  {
    id: 15,
    name: "Lunettes de Soleil Polarisées",
    price: 115.00,
    image: "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Protection UV400 et monture en acétate faite main pour un style intemporel."
  },
  {
    id: 16,
    name: "Sac de Voyage Week-end",
    price: 85.00,
    image: "https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Toile robuste et détails en cuir, la taille idéale pour vos escapades de deux jours."
  },
  {
    id: 17,
    name: "Clavier Sans Fil Minimaliste",
    price: 64.99,
    image: "https://images.pexels.com/photos/3471423/pexels-photo-3471423.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Design ultra-fin et touches silencieuses pour une productivité maximale sans encombrement."
  },
  {
    id: 18,
    name: "Set de Tasses en Céramique",
    price: 32.50,
    image: "https://images.pexels.com/photos/1170599/pexels-photo-1170599.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Fabrication artisanale avec un glaçage mat, parfait pour votre rituel café du matin."
  },

];

export function getProducts(){
  return products;
}

