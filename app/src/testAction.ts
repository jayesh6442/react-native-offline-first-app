import { db } from './index';

export function insertTestItem() {
    db.execSync(
        `INSERT INTO test_items (name) VALUES ('Clicked Button');`
    );

    const rows = db.getAllSync<{ id: number; name: string }>(
        'SELECT * FROM test_items;'
    );

    console.log('Rows after insert:', rows);
}
