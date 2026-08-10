import { useMemo, useState, createContext } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.item.id === product.id);

            if (existingItem) {
                return prevCart.map((item) =>
                    item.item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prevCart, { item: product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter((entry) => entry.item.id !== productId));
    };

    const updateQuantity = (productId, delta) => {
        setCart((prevCart) =>
            prevCart.flatMap((entry) => {
                if (entry.item.id !== productId) return [entry];

                const nextQuantity = entry.quantity + delta;
                return nextQuantity > 0 ? [{ ...entry, quantity: nextQuantity }] : [];
            })
        );
    };

    const clearCart = () => setCart([]);

    const totalItems = useMemo(() => cart.reduce((sum, entry) => sum + entry.quantity, 0), [cart]);
    const totalPrice = useMemo(() => cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0), [cart]);

    const value = useMemo(
        () => ({
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            totalItems,
            totalPrice,
        }),
        [cart, totalItems, totalPrice]
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}