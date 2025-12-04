import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShoppingCart, Phone, MapPin, Plus, Minus } from "lucide-react";
import { toast } from "sonner";
import chickenShawarma from "@/assets/chicken-shawarma.jpg";
import beefShawarma from "@/assets/beef-shawarma.jpg";
import chickenChips from "@/assets/chicken-chips.jpg";
import turkeyWings from "@/assets/turkey-wings.jpg";
import chickenWings from "@/assets/chicken-wings.jpg";
import chickenThighs from "@/assets/chicken-thighs.jpg";
import chickenDrumsticks from "@/assets/chicken-drumsticks.jpg";
import turkeyThighs from "@/assets/turkey-thighs.jpg";
import turkeyDrumsticks from "@/assets/turkey-drumsticks.jpg";
import heroBg from "@/assets/hero-bg.jpg";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

const MENU_ITEMS: MenuItem[] = [
  { id: "1", name: "Chicken Shawarma", description: "Grilled chicken with fresh veggies & tahini sauce", price: 1500, image: chickenShawarma },
  { id: "2", name: "Beef Shawarma", description: "Tender beef with lettuce, tomatoes & garlic sauce", price: 2000, image: beefShawarma },
  { id: "3", name: "Grilled Chicken & Chips", description: "Juicy grilled chicken with crispy chips", price: 2500, image: chickenChips },
  { id: "4", name: "Chicken Wings", description: "Crispy grilled chicken wings with special seasoning", price: 2000, image: chickenWings },
  { id: "5", name: "Chicken Thighs", description: "Juicy grilled chicken thighs, perfectly seasoned", price: 2200, image: chickenThighs },
  { id: "6", name: "Chicken Drumsticks", description: "Tender chicken drumsticks with crispy golden skin", price: 1800, image: chickenDrumsticks },
  { id: "7", name: "Turkey Wings", description: "Seasoned turkey wings, perfectly grilled", price: 3000, image: turkeyWings },
  { id: "8", name: "Turkey Thighs", description: "Succulent turkey thighs with herbs and spices", price: 3200, image: turkeyThighs },
  { id: "9", name: "Turkey Drumsticks", description: "Grilled turkey drumsticks with smoky flavor", price: 2800, image: turkeyDrumsticks },
];

const DRINKS = ["Pepsi", "Coke", "Fanta", "Water", "Malta"];

const Index = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [drink, setDrink] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("shawarma-cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem("shawarma-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    toast.success(`${item.name} added to cart!`);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ).filter(item => item.quantity > 0));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const sendToTelegram = async () => {
    if (!name || !phone) {
      toast.error("Please fill in your name and phone number");
      return;
    }

    setIsSubmitting(true);
    const message = `🧾 New Order\n\nCustomer: ${name}\nPhone: ${phone}\n${address ? `Address: ${address}\n` : ''}\nItems:\n${cart.map(item => `• ${item.name} × ${item.quantity} = ₦${(item.price * item.quantity).toLocaleString()}`).join('\n')}${drink ? `\n• ${drink}` : ''}\n\nTotal: ₦${total.toLocaleString()}`;

    // Replace with your bot token and chat ID
    const BOT_TOKEN = "YOUR_BOT_TOKEN";
    const CHAT_ID = "YOUR_CHAT_ID";
    
    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(message)}`);
      if (response.ok) {
        toast.success("Order sent! We'll call you shortly.");
        setCart([]);
        setName("");
        setPhone("");
        setAddress("");
        setDrink("");
      } else {
        toast.error("Failed to send order. Please try WhatsApp.");
      }
    } catch (error) {
      toast.error("Failed to send order. Please try WhatsApp.");
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-[300px] bg-cover bg-center" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center text-white">
          <h1 className="text-5xl font-bold mb-2">BXLU shawarma spot</h1>
          <p className="text-xl">Fresh. Grilled. Delicious. 🌯</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Our Menu</h2>
          <Sheet>
            <SheetTrigger asChild>
              <Button className="relative">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Cart {cart.length > 0 && `(${cart.length})`}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Your Order</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-4">
                {cart.length === 0 ? (
                  <p className="text-muted-foreground">Your cart is empty</p>
                ) : (
                  <>
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center">
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">₦{item.price.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="outline" onClick={() => updateQuantity(item.id, -1)}>
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button size="icon" variant="outline" onClick={() => updateQuantity(item.id, 1)}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    <div className="pt-4 border-t">
                      <p className="text-xl font-bold">Total: ₦{total.toLocaleString()}</p>
                    </div>
                    <div className="space-y-3">
                      <Input placeholder="Your Name *" value={name} onChange={(e) => setName(e.target.value)} />
                      <Input placeholder="Phone Number *" value={phone} onChange={(e) => setPhone(e.target.value)} />
                      <Textarea placeholder="Delivery Address (optional)" value={address} onChange={(e) => setAddress(e.target.value)} />
                      <Select value={drink} onValueChange={setDrink}>
                        <SelectTrigger>
                          <SelectValue placeholder="Add a drink?" />
                        </SelectTrigger>
                        <SelectContent>
                          {DRINKS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <Button className="w-full" onClick={sendToTelegram} disabled={isSubmitting}>
                        {isSubmitting ? "Sending..." : "Place Order"}
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MENU_ITEMS.map(item => (
            <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-primary">₦{item.price.toLocaleString()}</span>
                  <Button onClick={() => addToCart(item)}>Add to Cart</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <a href={`https://wa.me/2348012345678?text=Hi! I'd like to order`} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full p-4 shadow-lg transition-transform hover:scale-110">
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
};

export default Index;
