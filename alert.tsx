import { useCart } from "@/contexts/CartContext";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CheckoutDialog } from "./checkout-dialog";
import { useState } from "react";

export function CartDrawer() {
  const { state, dispatch } = useCart();
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <Sheet open={state.isCheckoutOpen} onOpenChange={(open) => dispatch({ type: "SET_CHECKOUT_OPEN", payload: open })}>
        <SheetContent className="w-full sm:max-w-md flex flex-col bg-background/95 backdrop-blur-md">
          <SheetHeader>
            <SheetTitle className="font-serif text-2xl">Your Kit</SheetTitle>
          </SheetHeader>
          
          <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-6">
            {state.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-2xl opacity-50">0</span>
                </div>
                <p>Your kit is empty.</p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    dispatch({ type: "SET_CHECKOUT_OPEN", payload: false });
                    document.getElementById("bookstore")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Browse Store
                </Button>
              </div>
            ) : (
              state.items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 border rounded-md bg-card/50">
                  <div className="w-20 h-24 rounded overflow-hidden bg-muted flex-shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col flex-1 justify-between">
                    <div>
                      <h4 className="font-medium line-clamp-2 text-sm">{item.title}</h4>
                      <p className="text-primary font-bold mt-1">₹{item.price}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 bg-muted/50 rounded-sm p-1">
                        <button 
                          onClick={() => dispatch({ type: "UPDATE_QTY", payload: { id: item.id, quantity: item.quantity - 1 }})}
                          className="w-6 h-6 flex items-center justify-center hover:bg-background rounded-sm"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => dispatch({ type: "UPDATE_QTY", payload: { id: item.id, quantity: item.quantity + 1 }})}
                          className="w-6 h-6 flex items-center justify-center hover:bg-background rounded-sm"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button 
                        onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}
                        className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {state.items.length > 0 && (
            <SheetFooter className="pt-6 border-t flex-col gap-4 sm:flex-col">
              <div className="flex justify-between items-center w-full">
                <span className="text-muted-foreground font-medium">Subtotal</span>
                <span className="font-bold text-xl">₹{subtotal}</span>
              </div>
              <Button 
                className="w-full" 
                size="lg"
                onClick={() => {
                  dispatch({ type: "SET_CHECKOUT_OPEN", payload: false });
                  setIsCheckoutModalOpen(true);
                }}
              >
                Proceed to Checkout
              </Button>
            </SheetFooter>
          )}
        </SheetContent>
      </Sheet>

      <CheckoutDialog 
        open={isCheckoutModalOpen} 
        onOpenChange={setIsCheckoutModalOpen}
        items={state.items}
        total={subtotal}
      />
    </>
  );
}
