import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  isChefSpecial?: boolean;
  isVegetarian?: boolean;
  isSpicy?: boolean;
}

interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    items: [
      {
        name: "Crispy Calamari",
        description: "Tender calamari rings, lightly breaded and fried, served with zesty marinara",
        price: "$12",
      },
      {
        name: "Bruschetta Trio",
        description: "Toasted ciabatta with tomato basil, mushroom truffle, and whipped ricotta",
        price: "$10",
        isVegetarian: true,
      },
      {
        name: "Spicy Tuna Tartare",
        description: "Fresh ahi tuna with avocado, sesame, and crispy wonton chips",
        price: "$16",
        isSpicy: true,
        isChefSpecial: true,
      },
      {
        name: "Soup of the Day",
        description: "Ask your server about today's fresh-made selection",
        price: "$8",
        isVegetarian: true,
      },
    ],
  },
  {
    id: "mains",
    name: "Main Course",
    items: [
      {
        name: "Golden Fork Burger",
        description: "Angus beef patty, aged cheddar, caramelized onions, house sauce, brioche bun",
        price: "$18",
        isChefSpecial: true,
      },
      {
        name: "Grilled Salmon Bowl",
        description: "Wild-caught salmon, quinoa, roasted vegetables, lemon herb dressing",
        price: "$22",
      },
      {
        name: "Mediterranean Grain Bowl",
        description: "Falafel, hummus, tabbouleh, pickled vegetables, tahini drizzle",
        price: "$16",
        isVegetarian: true,
      },
      {
        name: "Chicken Pesto Panini",
        description: "Grilled chicken, fresh mozzarella, sun-dried tomato pesto, arugula",
        price: "$15",
      },
      {
        name: "Spicy Thai Noodles",
        description: "Rice noodles, vegetables, peanuts, lime, chili-garlic sauce",
        price: "$14",
        isVegetarian: true,
        isSpicy: true,
      },
      {
        name: "Ribeye Steak",
        description: "12oz prime ribeye, herb butter, roasted potatoes, seasonal vegetables",
        price: "$34",
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      {
        name: "Molten Chocolate Cake",
        description: "Warm chocolate cake with a gooey center, vanilla bean ice cream",
        price: "$10",
        isChefSpecial: true,
      },
      {
        name: "Crème Brûlée",
        description: "Classic French custard with caramelized sugar crust",
        price: "$9",
        isVegetarian: true,
      },
      {
        name: "New York Cheesecake",
        description: "Creamy cheesecake with fresh berry compote",
        price: "$9",
        isVegetarian: true,
      },
      {
        name: "Affogato",
        description: "Espresso poured over vanilla gelato",
        price: "$7",
        isVegetarian: true,
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    items: [
      {
        name: "Fresh Lemonade",
        description: "House-made with mint and a hint of honey",
        price: "$5",
        isVegetarian: true,
      },
      {
        name: "Craft Iced Tea",
        description: "Cold-brewed black tea with peach or raspberry",
        price: "$4",
        isVegetarian: true,
      },
      {
        name: "Golden Sunset Mocktail",
        description: "Mango, passion fruit, sparkling water, edible flowers",
        price: "$8",
        isVegetarian: true,
        isChefSpecial: true,
      },
      {
        name: "Espresso",
        description: "Double shot of our signature house blend",
        price: "$4",
        isVegetarian: true,
      },
      {
        name: "Local Craft Beer",
        description: "Ask about our rotating selection",
        price: "$7",
      },
      {
        name: "House Wine",
        description: "Red or white by the glass",
        price: "$9",
      },
    ],
  },
];

const Menu = () => {
  const [activeTab, setActiveTab] = useState("starters");

  return (
    <section id="menu" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm uppercase tracking-[0.2em] mb-4 font-semibold">
            Our Menu
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Crafted with <span className="text-primary">Love</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every dish tells a story. Fresh ingredients, bold flavors, and
            recipes perfected over time.
          </p>
        </div>

        {/* Menu Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full max-w-lg mx-auto grid grid-cols-4 mb-12 bg-card">
            {menuData.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-medium"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuData.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                {category.items.map((item, index) => (
                  <MenuCard key={index} item={item} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

const MenuCard = ({ item }: { item: MenuItem }) => {
  return (
    <div
      className={`p-6 rounded-lg transition-all duration-300 hover:shadow-lg ${
        item.isChefSpecial
          ? "bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/30"
          : "bg-card border border-border"
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-serif font-semibold text-foreground">
              {item.name}
            </h3>
            {item.isChefSpecial && (
              <Badge className="bg-primary text-primary-foreground text-xs">
                Chef's Special
              </Badge>
            )}
            {item.isVegetarian && (
              <Badge variant="outline" className="text-xs border-green-500 text-green-600">
                V
              </Badge>
            )}
            {item.isSpicy && (
              <Badge variant="outline" className="text-xs border-red-500 text-red-600">
                🌶️
              </Badge>
            )}
          </div>
        </div>
        <span className="text-xl font-serif font-bold text-primary ml-4">
          {item.price}
        </span>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {item.description}
      </p>
    </div>
  );
};

export default Menu;
