import db from "../config/db.js";

export const getSuppliers = async (req, res, next) => {
  try {
    const [result] = await db.execute("SELECT * FROM supplier");

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getSupplierById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [result] = await db.execute("SELECT * FROM supplier WHERE id = ?", [
      id,
    ]);

    if (result.length === 0) {
      return res.status(404).json({
        status: "fail",
        message: "supplier not found",
      });
    }

    res.status(200).json({
      data: result[0],
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSupplier = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) throw Error("supplier ID is required");

    let queryDelete = "DELETE FROM supplier WHERE id = ?";
    const params = [id];

    const [result] = await db.execute(queryDelete, params);

    if (result.affectedRows === 0) {
      throw Error("supplier not found");
    }
    res.status(200).json({
      status: "success",
      message: "supplier deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const updateSupplier = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) throw Error("Supplier ID is required");

    const [exist] = await db.execute("SELECT * FROM supplier WHERE id = ?", [
      id,
    ]);

    if (exist.length === 0) {
      return res.status(404).json({
        status: "fail",
        message: "supplier not found",
      });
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
      UPDATE supplier
      SET ${fields.join(", ")}
      WHERE id = ?
    `;

    values.push(id);

    const [result] = await db.execute(queryUpdate, values);

    res.status(200).json({
      status: "success",
      message: "Supplier updated successfully",
      affectedRows: result.affectedRows,
    });
  } catch (error) {
    next(error);
  }
};

export const createSupplier = async (req, res, next) => {
  try {
    const { name, contactNumber } = req.body;

    let queryCreate = "INSERT INTO supplier (name,contact_number) VALUES (?,?)";

    const params = [name, contactNumber];

    const [result] = await db.execute(queryCreate, params);

    res.status(201).json({
      status: "success",
      message: "Supplier created successfully",
      data: {
        id: result.insertId,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const changeContactNumber = async (req, res, next) => {
  try {
    let query = `
        ALTER TABLE supplier 
        MODIFY contact_number varchar(15) ;
        `;
    await db.execute(query);
    res.status(200).json({
      message: "modify contact number successfully",
    });
  } catch (error) {
    next(error);
  }
};
