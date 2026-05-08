import { db } from "../../database/connection.js";

// Add Sale
export const addSale = (req, res) => {

  const { ProductID, QuantitySold, SaleDate } = req.body;

  const sql = `
    INSERT INTO Sales
    (ProductID, QuantitySold, SaleDate)
    VALUES (?, ?, ?)
  `;

  db.query(
    sql,
    [ProductID, QuantitySold, SaleDate],
    (err, result) => {
      if (err) res.send(err);
      else res.json({ message: "Sale Added" });
    }
  );
};

// Sales Details
export const salesDetails = (req, res) => {

  const sql = `
    SELECT Sales.SaleID,
           Products.ProductName,
           Sales.SaleDate
    FROM Sales
    JOIN Products
    ON Sales.ProductID = Products.ProductID
  `;

  db.query(sql, (err, result) => {
    if (err) res.send(err);
    else res.json(result);
  });
};

// Total Sold
export const totalSold = (req, res) => {

  const sql = `
    SELECT Products.ProductName,
           SUM(Sales.QuantitySold) AS TotalSold
    FROM Sales
    JOIN Products
    ON Sales.ProductID = Products.ProductID
    GROUP BY Products.ProductName
  `;

  db.query(sql, (err, result) => {
    if (err) res.send(err);
    else res.json(result);
  });
};