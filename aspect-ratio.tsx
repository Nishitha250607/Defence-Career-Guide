import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState } from "react";
import { useCart, CartItem } from "@/contexts/CartContext";
import { toast } from "sonner";
import { Shield, CheckCircle2 } from "lucide-react";

interface CheckoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CartItem[];
  total: number;
}

export function CheckoutDialog({ open, onOpenChange, items, total }: CheckoutDialogProps) {
  const { dispatch } = useCart();
  const [step, setStep] = useState<"details" | "success">("details");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderId, setOrderId] = useState("");

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderId(`DEF-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`);
      setStep("success");
      dispatch({ type: "CLEAR_CART" });
      toast.success("Order placed successfully!");
    }, 1500);
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => setStep("details"), 500);
  };

  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[550px] max-h-[90vh] overflow-y-auto">
        {step === "details" ? (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Secure Checkout
              </DialogTitle>
              <DialogDescription>
                Complete your order. This is a frontend simulation.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handlePlaceOrder} className="space-y-6 mt-4">
              <div className="space-y-4">
                <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">Shipping Details</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" required placeholder="Aspirant" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" required placeholder="Singh" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required placeholder="aspirant@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" required placeholder="123 Cantonment Area" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" required placeholder="Pune" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pin">PIN Code</Label>
                    <Input id="pin" required placeholder="411001" />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">Payment Method</h4>
                <RadioGroup defaultValue="upi" className="flex flex-col space-y-2">
                  <div className="flex items-center space-x-3 border p-3 rounded-md has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                    <RadioGroupItem value="upi" id="upi" />
                    <Label htmlFor="upi" className="flex-1 cursor-pointer">UPI (GPay, PhonePe)</Label>
                  </div>
                  <div className="flex items-center space-x-3 border p-3 rounded-md has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex-1 cursor-pointer">Credit / Debit Card</Label>
                  </div>
                  <div className="flex items-center space-x-3 border p-3 rounded-md has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="flex-1 cursor-pointer">Cash on Delivery</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="pt-4 border-t space-y-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total Amount</span>
                  <span className="text-primary">₹{total}</span>
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Processing..." : `Place Order • ₹${total}`}
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="font-serif text-3xl font-bold">Order Confirmed!</h2>
            <div className="space-y-2 text-muted-foreground">
              <p>Your preparation materials will be shipped soon.</p>
              <p className="font-mono text-sm bg-muted px-3 py-1 rounded-md inline-block">
                Order ID: {orderId}
              </p>
            </div>
            <Button onClick={handleClose} className="mt-8">
              Return to Website
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
