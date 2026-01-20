
import { db } from '../index';


export function addToCart(productId: string) {
    const now = Date.now();

    db.execSync(
        `
    INSERT INTO cart_items (product_id, quantity, updated_at)
    VALUES ('${productId}', 1, ${now});
    `
    );

    const rows = db.getAllSync<{
        id: number;
        product_id: string;
        quantity: number;
        updated_at: number;
    }>('SELECT * FROM cart_items;');

    console.log('Cart items:', rows);
}