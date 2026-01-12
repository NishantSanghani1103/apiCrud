const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const { adminRoutes } = require("./app/routes/admin/adminRoutes")
const app = express()
app.use(express.json())
app.use(cors())
app.use("/admin", adminRoutes)
app.listen(7000, () => {
    console.log("server connected with port : 7000");
})
mongoose.connect(`mongodb+srv://nishantsanghani133351_db_user:UTKaMlXVSvm25lIW@cluster0.vsoay0p.mongodb.net/?appName=Cluster0`).then(() => {
    console.log("Database Connected");
})
