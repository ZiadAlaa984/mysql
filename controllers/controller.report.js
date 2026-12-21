import db from "../config/db.js";

export const getHighestStockQuantity = async (req, res, next) => {
  try {
    const query = `
      SELECT *
      FROM product
      WHERE stock_quantity = (
        SELECT MAX(stock_quantity)
        FROM product
      )
    `;

    const [result] = await db.execute(query);

    res.status(200).json({
      result,
    });
  } catch (error) {
    next(error);
  }
};
export const getProductsSalesReport = async (req, res, next) => {
  try {
    const query = `
      SELECT
      product_id
      SUM(quantity_sold) as total_quantity_sold
      FROM sale
      GROUP BY product_id
    `;
    const [result] = await db.execute(query);

    res.status(200).json({
      result,
    });
  } catch (error) {
    next(error);
  }
};
export const getProductsSearchReport = async (req, res, next) => {
  try {
    const { search } = req.query;
    if (!search) throw Error("search query not exist");
    const query = `
      SELECT
      *
      FROM product
      WHERE name LIKE ?
    `;
    const [result] = await db.execute(query, [`${search}%`]);

    res.status(200).json({
      result,
    });
  } catch (error) {
    next(error);
  }
};
export const getProductsNeverSoldReport = async (req, res, next) => {
  try {
    const query = `
      SELECT p.*
      FROM product AS p
      LEFT JOIN sale AS s
      ON s.product_id = p.id
      WHERE s.product_id IS NULL
    `;

    const [result] = await db.execute(query);

    res.status(200).json({ result });
  } catch (error) {
    next(error);
  }
};

export const getSaleAndProduct = async (req, res, next) => {
  try {
    const query = `
      SELECT p.name, s.quantity_sold
      FROM product AS p
       JOIN sale AS s
      ON s.product_id = p.id
    `;

    const [result] = await db.execute(query);

    res.status(200).json({ result });
  } catch (error) {
    next(error);
  }
};
