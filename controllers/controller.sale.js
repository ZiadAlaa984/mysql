import db from "../config/db.js";

export const getSales = async (req, res, next) => {
  try {
    const [result] = await db.execute("SELECT * FROM sale");

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getSaleById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [result] = await db.execute("SELECT * FROM sale WHERE id = ?", [id]);

    if (result.length === 0) {
      return res.status(404).json({
        status: "fail",
        message: "Sale not found",
      });
    }

    res.status(200).json({
      data: result[0],
    });
  } catch (error) {
    next(error);
  }
};

// export const deleteSale = async (req, res, next) => {
//   try {
//     const { id } = req.params;

//     if (!id) throw Error("Sale ID is required");

//     let queryDelete = "DELETE FROM sale WHERE id = ?";
//     const params = [id];

//     const [result] = await db.execute(queryDelete, params);

//     if (result.affectedRows === 0) {
//       throw Error("Sale not found");
//     }
//     res.status(200).json({
//       status: "success",
//       message: "Sale deleted successfully",
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// export const updateSale = async (req, res, next) => {
//   try {
//     const { id } = req.params;

//     if (!id) throw Error("Sale ID is required");

//     const [exist] = await db.execute("SELECT * FROM sale WHERE id = ?", [id]);

//     if (exist.length === 0) {
//       return res.status(404).json({
//         status: "fail",
//         message: "Sale not found",
//       });
//     }
//     // 1. Define allowed fields
//     const allowedFields = {
//       quantitySold: "quantity_sold",
//       saleDate: "sale_date",
//     };

//     // 2. Get entries from request body
//     const entries = Object.entries(req.body);

//     // 3. Validate fields
//     if (!entries.length) {
//       throw Error("No data provided for update");
//     }

//     const invalidFields = entries.filter(
//       ([key]) => !Object.hasOwn(allowedFields, key),
//     );

//     if (invalidFields.length) {
//       throw Error("Invalid update fields");
//     }

//     // 4. Build dynamic SET and values
//     const fields = entries.map(([key]) => `${allowedFields[key]} = ?`);

//     const values = entries.map(([key, value]) => value);

//     // 6. Build and execute query
//     const queryUpdate = `
//       UPDATE sale
//       SET ${fields.join(", ")}
//       WHERE id = ?
//     `;

//     values.push(id);

//     const [result] = await db.execute(queryUpdate, values);

//     res.status(200).json({
//       status: "success",
//       message: "Sale updated successfully",
//       affectedRows: result.affectedRows,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

export const createSale = async (req, res, next) => {
  try {
    const { quantitySold, saleDate, productId } = req.body;

    // check product exist or not

    const queryCheckProduct = `SELECT id FROM product WHERE id = ?`;
    const paramsProduct = [productId];

    const [exist] = await db.execute(queryCheckProduct, paramsProduct);

    if (!exist.length) throw Error("product not exist");

    let queryCreate =
      "INSERT INTO sale (quantity_sold,sale_date,product_id	) VALUES (?,?,?)";

    const params = [quantitySold, saleDate, productId];

    const [result] = await db.execute(queryCreate, params);

    res.status(201).json({
      status: "success",
      message: "Sale created successfully",
      data: {
        id: result.insertId,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getSaleByProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) throw Error("Product ID is required");

    const [exist] = await db.execute("SELECT * FROM `product` WHERE id = ?", [
      id,
    ]);

    if (!exist.length) throw Error("product not found");

    const [result] = await db.execute(
      "SELECT * FROM sale WHERE product_id = ?",
      [id],
    );

    if (!result.length) throw Error("Sale not found");

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
