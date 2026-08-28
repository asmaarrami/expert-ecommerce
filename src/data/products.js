const produits = [
  {
    id: 1,
    nom: "PC Lenovo i3",
    prix: 1280,
    image: "/images/pc-portable-lenovo.jpg",
    description:
      "Ordinateur portable Lenovo i3 performant pour le travail et les études.",
  },
  {
    id: 2,
    nom: "PC Gamer ASUS",
    prix: 319,
    image: "/images/ecran-gaming.jpeg",
    description: "PC Gamer puissant pour jouer aux jeux récents.",
  },
  {
    id: 3,
    nom: "Clavier Gaming RGB",
    prix: 30,
    image: "/images/claviergamer.jpeg",
    description: "Clavier mécanique Gaming avec éclairage RGB.",
  },
  {
    id: 4,
    nom: "Souris Gaming",
    prix: 89,
    image: "/images/souris gaming.jpeg",
    description: "Souris Gaming précise et confortable.",
  },
  {
    id: 5,
    nom: "Casque Gaming",
    prix: 199,
    image: "/images/casquegaming.jpeg",
    description: "Casque audio Gaming avec microphone intégré.",
  },
  {
    id: 6,
    nom: "Écran Samsung 24 pouces",
    prix: 599,
    image: "/images/ecrandel.jpeg",
    description: "Écran Full HD 24 pouces idéal pour le travail et le Gaming.",
  },
  {
    id: 7,
    nom: "Disque SSD 1 To",
    prix: 299,
    image: "/images/disque.jpg",
    description: "SSD rapide de 1 To pour améliorer les performances.",
  },
  {
    id: 8,
    nom: "Smartphone Xiaomi Redmi Note 9",
    prix: 665,
    image: "/images/le-redmi-note-9-pro.jpg",
    description: "Smartphone Xiaomi Redmi Note 9.",
  },
  {
    id: 9,
    nom: "Baffle Bluetooth",
    prix: 10,
    image: "/images/bafle.jpg",
    description:
      "Baffle Bluetooth portable pour une expérience audio optimale.",
  },
  {
    id: 10,
    nom: "Répéteur WiFi Xiaomi MI-R03",
    prix: 65,
    image: "/images/repeteur-xiaomi.jpg",
    description: "Répéteur WiFi Xiaomi MI-R03 pour étendre votre réseau.",
  },
  {
    id: 11,
    nom: "Carte graphique Winmax GeForce GT 610 - 2G",
    prix: 175,
    image: "/images/carte graphique.jpg",
    description:
      "Carte graphique Winmax GeForce GT 610 - 2G pour améliorer les performances graphiques.",
  },
  {
    id: 12,
    nom: "Bouteille d'encre Epson 103",
    prix: 175,
    image: "/images/Bouteille103.jpg",
    description: "Bouteille d'encre Epson 103 pour votre imprimante.",
  },
  {
    id: 13,
    nom: "Module électronique métallique",
    prix: 195,
    image: "/images/bnb.jpg",
    description: "Module électronique métallique pour vos projets.",
  },
  {
    id: 14,
    nom: "HP LaserJet Pro MFP M130a",
    prix: 290,
    image: "/images/impri hp.jpg",
    description: "Imprimante HP LaserJet Pro MFP M130a pour votre bureau.",
  },
  {
    id: 15,
    nom: "Epson I3110 Canon Pixma G2420 3en1",
    prix: 550,
    image: "/images/impri can.jpg",
    description:
      "Imprimante Epson I3110 Canon Pixma G2420 3en1 pour votre bureau.",
  },
  {
    id: 16,
    nom: "Cartouche HP 652",
    prix: 45,
    image: "/images/cart.jpg",
    description: "Cartouche d'encre HP 652 pour votre imprimante.",
  },
  {
    id: 17,
    nom: "Cartouche Canon 510 noir / 511",
    prix: 59,
    image: "/images/can.jpeg",
    description:
      "Cartouche d'encre Canon 510 noir / 511 pour votre imprimante.",
  },
  {
    id: 18,
    nom: "Cartouche HP 122 noir / 123",
    prix: 60,
    image: "/images/cartou.jpg",
    description: "Cartouche d'encre HP 122 noir / 123 pour votre imprimante.",
  },
  {
    id: 19,
    nom: "OPPO A3 (CPG2669)",
    prix: 850,
    image: "/images/oppoa3.jpeg",
    description: "Smartphone OPPO A3 (CPG2669) pour votre usage quotidien.",
  },
  {
    id: 20,
    nom: "OPPO A5PRO 8/256 Go",
    prix: 950,
    image: "/images/oppoa5pro.jpeg",
    description: "Smartphone OPPO A5PRO 8/256 Go pour votre usage quotidien.",
  },
  {
    id: 21,
    nom: "OPPO A76 (CPH2375)",
    prix: 860,
    image: "/images/oppoa76.jpeg",
    description: "Smartphone OPPO A76 (CPH2375) pour votre usage quotidien.",
  },
  {
    id: 22,
    nom: "Galaxy S26 Ultra (12/512 Go)",
    prix: 7999,
    image: "/images/samsung.jpeg",
    description:
      "Smartphone Galaxy S26 Ultra (12/512 Go) pour votre usage quotidien.",
  },
  {
    id: 23,
    nom: "Galaxy A07 4G (6/128 Go)",
    prix: 580,
    image: "/images/samsunga07.jpeg",
    description:
      "Smartphone Galaxy A07 4G (6/128 Go) pour votre usage quotidien.",
  },
  {
    id: 24,
    nom: "Galaxy A56 5G (8/128 Go)",
    prix: 1600,
    image: "/images/samsunga56.jpeg",
    description:
      "Smartphone Galaxy A56 5G (8/128 Go) pour votre usage quotidien.",
  },
  {
    id: 25,
    nom: "Xiaomi 12 (12 Go / 256 Go)",
    prix: 3000,
    image: "/images/xiaomi12.jpeg",
    description:
      "Smartphone Xiaomi 12 avec 12 Go de RAM et 256 Go de stockage.",
  },
  {
    id: 26,
    nom: "Xiaomi 14T (12 Go / 512 Go)",
    prix: 3000,
    image: "/images/xiaomi14t.jpeg",
    description:
      "Smartphone Xiaomi 14T avec 12 Go de RAM et 512 Go de stockage.",
  },
  {
    id: 27,
    nom: "Redmi 14C (4/128 Go - 6/128 Go - 8/256 Go)",
    prix: 500,
    image: "/images/xiaomiredmi14c.jpeg",
    description:
      "Smartphone Xiaomi Redmi 14C disponible avec plusieurs configurations.",
  },
  {
    id: 28,
    nom: "iPhone 12 - 128 Go",
    prix: 2000,
    image: "/images/iphone12.jpeg",
    description: "Smartphone iPhone 12 avec 128 Go de stockage.",
  },
  {
    id: 29,
    nom: "iPhone 13 Pro - 128 Go",
    prix: 2500,
    image: "/images/iphone13pro.jpeg",
    description: "Smartphone iPhone 13 Pro avec 128 Go de stockage.",
  },
  {
    id: 30,
    nom: "iPhone 14 Pro - 128 Go",
    prix: 5300,
    image: "/images/iphone14pro.jpeg",
    description: "Smartphone iPhone 14 Pro avec 128 Go de stockage.",
  },
  {
    id: 31,
    nom: "INFINIX HOT 60 PRO Plus 8+8 Go 256 Go",
    prix: 780,
    image: "/images/infinixhot60pro.jpeg",
    description:
      "Smartphone INFINIX HOT 60 PRO Plus avec 8+8 Go de RAM et 256 Go.",
  },
  {
    id: 32,
    nom: "INFINIX Smart 10 4 Go / 128 Go",
    prix: 319,
    image: "/images/infinixsmart10.jpeg",
    description:
      "Smartphone INFINIX Smart 10 avec 4 Go de RAM et 128 Go de stockage.",
  },
  {
    id: 33,
    nom: "Micro Casque Gamer",
    prix: 40,
    image: "/images/casquegaming.jpeg",
    description: "Casque gaming pour une expérience audio immersive.",
  },
  {
    id: 34,
    nom: "Casque Bluetooth sans fil",
    prix: 30,
    image: "/images/casquesansfil.jpeg",
    description: "Casque sans fil pour une expérience audio immersive.",
  },
  {
    id: 35,
    nom: "Clavier Dell",
    prix: 15,
    image: "/images/clavier1.jpeg",
    description: "Clavier Dell pour une expérience de saisie optimale.",
  },
  {
    id: 36,
    nom: "Clavier Gaming",
    prix: 30,
    image: "/images/claviergamer.jpeg",
    description: "Clavier Gaming pour une expérience de saisie optimale.",
  },
  {
    id: 37,
    nom: "Écran Dell 20 HD LED (E2020H)",
    prix: 250,
    image: "/images/ecrandel.jpeg",
    description:
      "Écran Dell 20 HD LED (E2020H) pour une expérience visuelle optimale.",
  },
  {
    id: 38,
    nom: "Écran Gaming Lenovo Legion R24s 23.8",
    prix: 319,
    image: "/images/ecran-gaming.jpeg",
    description:
      "Écran Gaming Lenovo Legion R24s 23.8 pour une expérience visuelle optimale.",
  },
  {
    id: 39,
    nom: "JBL PartyBox 710",
    prix: 350,
    image: "/images/jbl.jpeg",
    description:
      "Enceinte JBL PartyBox 710 pour une expérience audio immersive.",
  },
  {
    id: 40,
    nom: "JBL WiFi",
    prix: 85,
    image: "/images/jblwifi.jpeg",
    description: "Enceinte JBL WiFi pour une expérience audio immersive.",
  },
  {
    id: 41,
    nom: "Pack Sac Lenovo",
    prix: 120,
    image: "/images/pacsac.jpeg",
    description:
      "Pack de sacs Lenovo pratique pour transporter votre matériel.",
  },
  {
    id: 42,
    nom: "Sac PC Portable Lenovo",
    prix: 25,
    image: "/images/sacpc.jpeg",
    description: "Sac PC Portable Lenovo pratique et adapté au transport.",
  },
];

export default produits;
