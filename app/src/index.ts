// import * as SQLite from 'expo-sqlite';

// export const db = SQLite.openDatabaseSync('app.db');

// export function initDB() {
//     console.log('DB init started');

//     db.execSync(`
//     PRAGMA journal_mode = WAL;
// `);

//     console.log('DB ready');


//     db.execSync(`
//     CREATE TABLE IF NOT EXISTS test_items (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     name TEXT NOT NULL
//     );
// `);


//     console.log("Table Created");
//     // Insert one row
//     //     db.execSync(`
//     //     INSERT INTO test_items (name)
//     //     VALUES ('Hello SQLite');
//     //   `);

//     // Read rows back
//     // const rows = db.getAllSync<{ id: number; name: string }>(
//     //     'SELECT * FROM test_items;'
//     // );

//     // console.log('Rows from DB:', rows);
// }


// import * as SQLite from 'expo-sqlite';

// export const db = SQLite.openDatabaseSync('app.db');

// export function initDB() {
//     console.log('DB init started');

//     db.execSync(`
//     CREATE TABLE IF NOT EXISTS cart_items (
//       id INTEGER PRIMARY KEY AUTOINCREMENT,
//       product_id TEXT NOT NULL,
//       quantity INTEGER NOT NULL,
//       updated_at INTEGER NOT NULL
//     );
//   `);

//     console.log('DB ready');
// }


import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('app.db');

export function initDB() {
    console.log('DB init started');

    db.execSync(`
    CREATE TABLE IF NOT EXISTS cart_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `);

    db.execSync(`
    CREATE TABLE IF NOT EXISTS sync_queue (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      payload TEXT NOT NULL,
      status TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);

    console.log('DB ready');
}
