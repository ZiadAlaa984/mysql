import express from "express";
import { connectDB } from "./config/db.js";
import {
  getProducts,
  createProduct,
  deleteProduct,
  updateProduct,
  getProductById,
  addCategory,
  removeCategory,
  productNameConstrain,
} from "./controllers/controller.product.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import {
  changeContactNumber,
  createSupplier,
  deleteSupplier,
  getSupplierById,
  getSuppliers,
  updateSupplier,
} from "./controllers/controller.supplier.js";
import {
  getSales,
  createSale,
  // deleteSale,
  getSaleById,
  getSaleByProduct,
  // updateSale,
} from "./controllers/controller.sale.js";
import {
  getHighestStockQuantity,
  getProductsNeverSoldReport,
  getProductsSalesReport,
  getProductsSearchReport,
  getSaleAndProduct,
} from "./controllers/controller.report.js";

const app = express();
app.use(express.json());

connectDB();

// CRUD operations for the Products

app.get("/products", getProducts);
app.get("/products/:id", getProductById);
app.patch("/products/:id", updateProduct);
app.delete("/products/:id", deleteProduct);
app.post("/products", createProduct);
// ● Add and Deleted a Category column to the Products table.
app.post("/products/add-category", addCategory);
app.post("/products/drop-category", removeCategory);

// ● Add a NOT NULL constraint to ProductName.
app.post("/products/productName-constraint", productNameConstrain);

// report
app.get("/reports/product-sales", getProductsSalesReport);
app.get("/reports/product", getProductsSearchReport);
app.get("/reports/Products-Never-Sold", getProductsNeverSoldReport);
app.get("/reports/get-Sale-and-Product", getSaleAndProduct);
app.get("/reports/highest-stock-quantity", getHighestStockQuantity);

// CRUD operations for the Sales

app.get("/sales", getSales);
app.get("/sales/:id", getSaleById);
app.get("/product/:id/sales", getSaleByProduct);

// app.patch("/sales/:id", updateSale);
// app.delete("/sales/:id", deleteSale);
app.post("/sales", createSale);

// CRUD operations for the Sales

app.get("/suppliers", getSuppliers);
app.get("/suppliers/:id", getSupplierById);
app.patch("/suppliers/:id", updateSupplier);
app.delete("/suppliers/:id", deleteSupplier);
app.post("/suppliers", createSupplier);

// ● Change ContactNumber to VARCHAR(15).
app.post("/suppliers/changeContactNumber", changeContactNumber);

app.use(errorMiddleware);

// Not Found Middleware
app.use((req, res) => {
  res.status(404).json({
    status: "fail",
    message: "Route not found",
  });
});

app.listen(4000, () => {
  console.log("localhost running in host 4000");
});
