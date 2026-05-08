import { db } from "../../database/connection.js";

// Get Suppliers
export const getSuppliers = (req, res) => {

  const sql = "SELECT * FROM Suppliers";

  db.query(sql, (err, result) => {
    if (err) res.send(err);
    else res.json(result);
  });
};

// Suppliers starting with F
export const suppliersWithF = (req, res) => {

  const sql = `
    SELECT *
    FROM Suppliers
    WHERE SupplierName LIKE 'F%'
  `;

  db.query(sql, (err, result) => {
    if (err) res.send(err);
    else res.json(result);
  });
};