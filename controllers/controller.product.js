import db from "../config/db.js";

export const getProducts = async (req, res, next) => {
  try {
    const [result] = await db.execute("SELECT * FROM product");

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [result] = await db.execute("SELECT * FROM product WHERE id = ?", [
      id,
    ]);

    if (result.length === 0) {
      return res.status(404).json({
        status: "fail",
        message: "Product not found",
      });
    }

    res.status(200).json({
      data: result[0],
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) throw Error("Product ID is required");

    let queryDelete = "DELETE FROM product WHERE id = ?";
    const params = [id];

    const [result] = await db.execute(queryDelete, params);

    if (result.affectedRows === 0) {
      throw Error("Product not found");
    }
    res.status(200).json({
      status: "success",
      message: "product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) throw Error("Product ID is required");

    // 5. Check product existence
    const [exist] = await db.execute("SELECT id FROM product WHERE id = ?", [
      id,
    ]);

    if (!exist.length) {
      throw Error("Product does not exist");
    }

    // 1. Define allowed fields
    const allowedFields = {
      name: "name",
      price: "price",
      stockQuantity: "stock_quantity",
    };

    // 2. Get entries from request body
    const entries = Object.entries(req.body);

    // 3. Validate fields
    if (!entries.length) {
      throw Error("No data provided for update");
    }

    const invalidFields = entries.filter(
      ([key]) => !Object.hasOwn(allowedFields, key),
    );

    if (invalidFields.length) {
      throw Error("Invalid update fields");
    }

    // 4. Build dynamic SET and values
    const fields = entries.map(([key]) => `${allowedFields[key]} = ?`);

    const values = entries.map(([key, value]) => value);

    // 6. Build and execute query
    const queryUpdate = `
      UPDATE product
      SET ${fields.join(", ")}
      WHERE id = ?
    `;

    values.push(id);

    const [result] = await db.execute(queryUpdate, values);

    res.status(200).json({
      status: "success",
      message: "Product updated successfully",
      affectedRows: result.affectedRows,
    });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const { name, price, stockQuantity, supplierId } = req.body;

    // check supplier exist or not

    const queryCheckSupplier = `SELECT id FROM supplier WHERE id = ?`;
    const paramsSupplier = [supplierId];

    const [exist] = await db.execute(queryCheckSupplier, paramsSupplier);

    if (!exist.length) throw Error("supplier not exist");

    let queryCreate =
      "INSERT INTO product (name,price,stock_quantity,supplier_id) VALUES (?,?,?,?)";

    const params = [name, price, stockQuantity, supplierId];

    const [result] = await db.execute(queryCreate, params);

    res.status(201).json({
      status: "success",
      message: "product created successfully",
      data: {
        id: result.insertId,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const addCategory = async (req, res, next) => {
  try {
    let query = `
    ALTER TABLE  product 
    ADD category varchar(20)
    `;
    await db.execute(query);

    res.status(200).json({
      message: "created column category successfully",
    });
  } catch (error) {
    next(error);
  }
};
export const removeCategory = async (req, res, next) => {
  try {
    let query = `
    ALTER TABLE  product 
    DROP COLUMN category
    `;
    await db.execute(query);

    res.status(200).json({
      message: "deleted column category successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const productNameConstrain = async (req, res, next) => {
  try {
    let query = `
ALTER TABLE product
MODIFY COLUMN name VARCHAR(255) NOT NULL;
  `;
    await db.execute(query);

    res.status(200).json({
      message: " MODIFY column name successfully",
    });
  } catch (error) {
    next(error);
  }
};
