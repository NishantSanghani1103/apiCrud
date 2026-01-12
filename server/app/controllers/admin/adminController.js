const { adminModel } = require("../../model/adminModel")
const adminAdd = async (req, res) => {
    try {
        let { name, email, phone } = req.body
        if (!name || !email || !phone) {
            return res.status(400).json({
                success: false,
                msg: "Please Fill All The Required Fields"
            })
        }
        else {
            let userAdd = {
                name,
                email,
                phone
            }
            let data = await adminModel.insertOne(userAdd)

            return res.status(201).json({
                success: true,
                msg: "User Created",
                data
            })
        }

    } catch (error) {
        if (error.code == 11000) {
            return res.status(409).json({
                success: false,
                msg: "Email or Phone Already Exists"
            })
        }
        else {
            return res.status(500).json({
                success: false,
                error,
                msg: "Internal Server Error"
            })
        }
    }
}

const adminView = async (req, res) => {
    try {
        let data = await adminModel.find()
        return res.status(200).json({
            success: true,
            msg: "User Data Viewd",
            data
        })
    } catch (error) {
        return res.status(500).json({
            sucess: false,
            msg: "Internal Server Error"
        })
    }
}

const adminSingleView = async (req, res) => {
    try {
        let { id } = req.params
        let data = await adminModel.findOne({ _id: id })
        return res.status(200).json({
            success: true,
            msg: "User Single Data Viewd",
            data
        })
    } catch (error) {
        return res.status(500).json({
            sucess: false,
            msg: "Internal Server Error"
        })
    }
}
const adminUpdate = async (req, res) => {
    try {
        let { id } = req.params
        let checkUser = await adminModel.findOne({ _id: id })
        let { name, email, phone } = req.body
        if (checkUser.name == name && checkUser.email == email && checkUser.phone == phone) {
            return res.status(409).json({
                success: false,
                msg: "Field Already Exists"
            })
        }
        else {
            let userUpdate = {
                name,
                email,
                phone
            }
            let data = await adminModel.updateOne({ _id: id }, { $set: userUpdate })
            return res.status(201).json({
                success: true,
                msg: "User Data Updated",
                data
            })
        }
    } catch (error) {
        return res.status(500).json({
            sucess: false,
            msg: "Internal Server Error",
            error
        })
    }
}

const adminDelete = async (req, res) => {
    try {
        let { id } = req.params
        let data = await adminModel.deleteOne({ _id: id })
        return res.status(201).json({
            success: true,
            msg: "User Data Deleted",
            data
        })
    } catch (error) {
        return res.status(500).json({
            sucess: false,
            msg: "Internal Server Error",
            error
        })
    }
}

module.exports = { adminAdd, adminView, adminSingleView, adminUpdate, adminDelete }