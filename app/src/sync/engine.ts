import { db } from '../index';

export function processSyncQueueOnce() {
    // 1. Read ONE pending item
    const rows = db.getAllSync<{
        id: number;
        type: string;
        payload: string;
    }>(
        `
    SELECT id, type, payload
    FROM sync_queue
    WHERE status = 'PENDING'
    ORDER BY created_at
    LIMIT 1;
    `
    );

    if (rows.length === 0) {
        console.log('No pending sync items');
        return;
    }

    const item = rows[0];

    // 2. "Send" to server (fake)
    console.log('Syncing item:', item);

    // 3. Mark as DONE
    db.runSync(
        `
    UPDATE sync_queue
    SET status = 'DONE'
    WHERE id = ?;
    `,
        [item.id]
    );

    console.log('Sync complete for item', item.id);
}
