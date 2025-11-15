import { SQLiteDatabase } from "expo-sqlite";
import { Grocery_item } from "types/grocery_item";

// INIT TABLE
export const initTable = async (db: SQLiteDatabase) => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS grocery_items(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      quantity INTEGER DEFAULT 1,
      category TEXT,
      bought INTEGER DEFAULT 0,
      created_at INTEGER
    )
  `);
  await seedSampleData(db);
};
// SEED DATA
const seedSampleData = async (db: SQLiteDatabase) => {
  // Check xem bảng có trống hay không
  const rows = await db.getAllAsync(`SELECT id FROM grocery_items LIMIT 1`);

  if (rows.length > 0) return; // => đã có dữ liệu, không seed nữa

  console.log("Seeding sample grocery items...");

  await db.runAsync(
    `INSERT INTO grocery_items (name, quantity, category, bought, created_at)
     VALUES (?, ?, ?, ?, ?)`,
    ["Sữa", 1, "Food", 0, Date.now()]
  );

  await db.runAsync(
    `INSERT INTO grocery_items (name, quantity, category, bought, created_at)
     VALUES (?, ?, ?, ?, ?)`,
    ["Trứng", 12, "Food", 0, Date.now()]
  );

  await db.runAsync(
    `INSERT INTO grocery_items (name, quantity, category, bought, created_at)
     VALUES (?, ?, ?, ?, ?)`,
    ["Bánh mì", 2, "Food", 0, Date.now()]
  );
};

// CREATE
export const createGroceryItem = async (
  db: SQLiteDatabase,
  data: Grocery_item
) => {
  await db.runAsync(
    `INSERT INTO grocery_items (name, quantity, category, bought, created_at)
     VALUES (?, ?, ?, ?, ?)`,
    [
      data.name,
      data.quantity,
      data.category,
      data.bought,
      data.create_at.toString(),
    ]
  );
};

// READ ALL
export const getAllGroceryItems = async (db: SQLiteDatabase) => {
  return await db.getAllAsync<Grocery_item>(`SELECT * FROM grocery_items`);
};

// READ ONE
export const getGroceryItemById = async (db: SQLiteDatabase, id: number) => {
  return await db.getFirstAsync<Grocery_item>(
    `SELECT * FROM grocery_items WHERE id = ?`,
    [id]
  );
};

// UPDATE
export const updateGroceryItem = async (
  db: SQLiteDatabase,
  data: Grocery_item
) => {
  await db.runAsync(
    `UPDATE grocery_items
        SET name = ?,
            quantity = ?,
            category = ?,
            bought = ?,
            created_at = ?
      WHERE id = ?`,
    [
      data.name,
      data.quantity,
      data.category,
      data.bought ? 1 : 0,
      data.create_at.toString(),
      data.id,
    ]
  );
};

// DELETE (XÓA CỨNG)
export const deleteGroceryItem = async (db: SQLiteDatabase, id: number) => {
  await db.runAsync(`DELETE FROM grocery_items WHERE id = ?`, [id]);
};
