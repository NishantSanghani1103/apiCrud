const express = require("express")
const { adminAdd, adminView, adminSingleView, adminUpdate, adminDelete } = require("../../controllers/admin/adminController")
const adminRoutes = express.Router()
adminRoutes.post("/add", adminAdd)
adminRoutes.get("/view", adminView)
adminRoutes.get("/view/:id", adminSingleView)
adminRoutes.put("/edit/:id",adminUpdate)
adminRoutes.delete("/delete/:id",adminDelete)
module.exports = { adminRoutes }