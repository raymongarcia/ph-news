export type HomeArticle = {
  id: string;
  category: string;
  location: string;
  title: string;
  imageUrl: string;
  imageAlt: string;
  leftPercentage: number;
  centerPercentage: number;
  rightPercentage: number;
  sourceCount: number;
};

export const homeArticles: HomeArticle[] = [
  {
    id: "1",
    category: "Politics",
    location: "United States",
    title: "Congress debates new climate policy framework ahead of deadline",
    imageUrl:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=600&h=400&fit=crop",
    imageAlt: "US Capitol building",
    leftPercentage: 20,
    centerPercentage: 31,
    rightPercentage: 49,
    sourceCount: 12,
  },
  {
    id: "2",
    category: "Health",
    location: "United States",
    title: "FDA approves new treatment protocol for chronic disease patients",
    imageUrl:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    imageAlt: "Medical research laboratory",
    leftPercentage: 35,
    centerPercentage: 42,
    rightPercentage: 23,
    sourceCount: 9,
  },
  {
    id: "3",
    category: "World",
    location: "Europe",
    title: "European leaders convene emergency summit on regional security",
    imageUrl:
      "https://images.unsplash.com/photo-1520523839897-bd055644ed95?w=600&h=400&fit=crop",
    imageAlt: "European parliament building",
    leftPercentage: 28,
    centerPercentage: 45,
    rightPercentage: 27,
    sourceCount: 15,
  },
  {
    id: "4",
    category: "Business",
    location: "United States",
    title: "Markets react to central bank signals on interest rate outlook",
    imageUrl:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
    imageAlt: "Stock market trading floor",
    leftPercentage: 18,
    centerPercentage: 38,
    rightPercentage: 44,
    sourceCount: 11,
  },
  {
    id: "5",
    category: "Technology",
    location: "United States",
    title: "Major tech firms announce joint AI safety standards initiative",
    imageUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    imageAlt: "AI technology visualization",
    leftPercentage: 32,
    centerPercentage: 40,
    rightPercentage: 28,
    sourceCount: 8,
  },
  {
    id: "6",
    category: "Sports",
    location: "International",
    title: "World Cup qualifiers produce surprise results across groups",
    imageUrl:
      "https://images.unsplash.com/photo-1431324155629-1a6deb162ef8?w=600&h=400&fit=crop",
    imageAlt: "Soccer stadium during match",
    leftPercentage: 22,
    centerPercentage: 56,
    rightPercentage: 22,
    sourceCount: 14,
  },
  {
    id: "7",
    category: "Environment",
    location: "Global",
    title: "UN report warns of accelerating climate impact on coastal cities",
    imageUrl:
      "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=600&h=400&fit=crop",
    imageAlt: "Coastal city skyline",
    leftPercentage: 40,
    centerPercentage: 35,
    rightPercentage: 25,
    sourceCount: 10,
  },
  {
    id: "8",
    category: "Politics",
    location: "United States",
    title: "State governors clash over immigration enforcement policies",
    imageUrl:
      "https://images.unsplash.com/photo-1541872703-74c5a44343a9?w=600&h=400&fit=crop",
    imageAlt: "State capitol building",
    leftPercentage: 15,
    centerPercentage: 30,
    rightPercentage: 55,
    sourceCount: 13,
  },
  {
    id: "9",
    category: "Health",
    location: "Global",
    title: "WHO updates guidance on pandemic preparedness measures",
    imageUrl:
      "https://images.unsplash.com/photo-1584036561566-afac78657884?w=600&h=400&fit=crop",
    imageAlt: "WHO headquarters",
    leftPercentage: 38,
    centerPercentage: 44,
    rightPercentage: 18,
    sourceCount: 7,
  },
  {
    id: "10",
    category: "Business",
    location: "International",
    title: "Global supply chain shifts reshape manufacturing hubs",
    imageUrl:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    imageAlt: "Shipping containers at port",
    leftPercentage: 25,
    centerPercentage: 50,
    rightPercentage: 25,
    sourceCount: 16,
  },
  {
    id: "11",
    category: "World",
    location: "Asia",
    title: "Regional trade pact negotiations enter final round of talks",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
    imageAlt: "Modern city skyline in Asia",
    leftPercentage: 30,
    centerPercentage: 42,
    rightPercentage: 28,
    sourceCount: 11,
  },
  {
    id: "12",
    category: "Technology",
    location: "United States",
    title: "Cybersecurity agencies warn of rising ransomware threats",
    imageUrl:
      "https://images.unsplash.com/photo-1550751827-4bd374c758f2?w=600&h=400&fit=crop",
    imageAlt: "Cybersecurity concept",
    leftPercentage: 27,
    centerPercentage: 48,
    rightPercentage: 25,
    sourceCount: 9,
  },
];

export const categoryTopics = [
  "World Cup",
  "IPL",
  "Social Media",
  "Business & Markets",
  "Climate",
  "Elections",
  "Healthcare",
  "AI & Tech",
  "Immigration",
  "Supreme Court",
];
