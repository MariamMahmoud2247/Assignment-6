import { db } from "../../database/connection.js";

// Get all products
export const getProducts = (req, res) => {

  const sql = "SELECT * FROM Products";

  db.query(sql, (err, result) => {
    if (err) res.send(err);
    else res.json(result);
  });
};

// Add product
export const addProduct = (req, res) => {

  const { ProductName, Price, StockQuantity, SupplierID } = req.body;

  const sql = `
    INSERT INTO Products
    (ProductName, Price, StockQuantity, SupplierID)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [ProductName, Price, StockQuantity, SupplierID],
    (err, result) => {
      if (err) res.send(err);
      else res.json({ message: "Product Added" });
    }
  );
};

// Update Bread Price
export const updateBread = (req, res) => {

  const sql = `
    UPDATE Products
    SET Price = 25
    WHERE ProductName = 'Bread'
  `;

  db.query(sql, (err, result) => {
    if (err) res.send(err);
    else res.json({ message: "Bread Updated" });
  });
};

// Delete Eggs
export const deleteEggs = (req, res) => {

  const sql = `
    DELETE FROM Products
    WHERE ProductName = 'Eggs'
  `;

  db.query(sql, (err, result) => {
    if (err) res.send(err);
    else res.json({ message: "Eggs Deleted" });
  });
};

// Highest Stock
export const highestStock = (req, res) => {

  const sql = `
    SELECT *
    FROM Products
    ORDER BY StockQuantity DESC
    LIMIT 1
  `;

  db.query(sql, (err, result) => {
    if (err) res.send(err);
    else res.json(result);
  });
};

// Never Sold
export const neverSold = (req, res) => {

  const sql = `
    SELECT *
    FROM Products
    WHERE ProductID NOT IN (
      SELECT ProductID FROM Sales
    )
  `;

  db.query(sql, (err, result) => {
    if (err) res.send(err);
    else res.json(result);
  });
};