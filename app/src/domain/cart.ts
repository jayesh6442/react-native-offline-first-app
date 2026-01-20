
// import { db } from '../index';
// export function addToCart(productId: string) {
//     const now = Date.now();

//     db.execSync(
//         `
//     INSERT INTO cart_items (product_id, quantity, updated_at)
//     VALUES ('${productId}', 1, ${now});
//     `
//     );

//     const rows = db.getAllSync<{
//         id: number;
//         product_id: string;
//         quantity: number;
//         updated_at: number;
//     }>('SELECT * FROM cart_items;');

//     console.log('Cart items:', rows);
// }

// import { db } from '../index';

// export function addToCart(productId: string) {
//     const now = Date.now();

//     // 1. Write actual data
//     db.execSync(
//         `
//     INSERT INTO cart_items (product_id, quantity, updated_at)
//     VALUES ('${productId}', 1, ${now});
//     `
//     );

//     // 2. Log intent for future sync
//     db.execSync(
//         `
//     INSERT INTO sync_queue (type, payload, status, created_at)
//     VALUES ('ADD_TO_CART', '${JSON.stringify({ productId })}', 'PENDING', ${now});
//     `
//     );

//     // 3. Read both tables for visibility
//     const cartRows = db.getAllSync(
//         'SELECT * FROM cart_items;'
//     );

//     const syncRows = db.getAllSync(
//         'SELECT * FROM sync_queue;'
//     );

//     console.log('Cart items:', cartRows);
//     console.log('Sync queue:', syncRows);
// }
import { db } from '../index';

export function addToCart(productId: string) {
    const now = Date.now();

    // 1. Write actual data (WITH params)
    db.runSync(
        `
    INSERT INTO cart_items (product_id, quantity, updated_at)
    VALUES (?, ?, ?);
    `,
        [productId, 1, now]
    );

    // 2. Log intent (WITH params)
    db.runSync(
        `
    INSERT INTO sync_queue (type, payload, status, created_at)
    VALUES (?, ?, ?, ?);
    `,
        [
            'ADD_TO_CART',
            JSON.stringify({ productId }),
            'PENDING',
            now,
        ]
    );

    // 3. Read both tables
    const cartRows = db.getAllSync(
        'SELECT * FROM cart_items;'
    );

    const syncRows = db.getAllSync(
        'SELECT * FROM sync_queue;'
    );

    console.log('Cart items:', cartRows);
    console.log('Sync queue:', syncRows);
}
