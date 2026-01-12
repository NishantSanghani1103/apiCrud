import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import Swal from 'sweetalert2'
export default function Home() {
    const [userValue, setuserValue] = useState({
        name: "",
        email: "",
        phone: ""
    })
    const [userData, setuserData] = useState([])
    const [cId, setcId] = useState(null)
    const userAdd = (event) => {
        event.preventDefault()
        userView()
        if (cId) {
            axios.put(`http://localhost:7000/admin/edit/${cId}`, userValue)
                .then((res) => {
                    toast.success(res.data.msg)
                    setcId(null)
                })
                .catch((error) => {
                    toast.error(error.response.data.msg);
                })
        }
        else {
            axios.post(`http://localhost:7000/admin/add`, userValue)
                .then((res) => {
                    toast.success(res.data.msg);
                }).catch((error) => {
                    toast.error(error.response.data.msg);
                })
            userView()
        }

    }

    const userView = () => {
        axios.get(`http://localhost:7000/admin/view`)
            .then((res) => {
                setuserData(res.data.data);
            }).catch((error) => {
                toast.error(error.message);
            })
    }
    const userSingleView = (id) => {
        setcId(id)
        axios.get(`http://localhost:7000/admin/view/${id}`)
            .then((res) => {
                setuserValue({
                    name: res.data.data.name,
                    email: res.data.data.email,
                    phone: res.data.data.phone
                })
            })
    }
    const userDelete = (id) => {
        setcId(id)
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete(`http://localhost:7000/admin/delete/${id}`)
                    .then((res) => {
                        setcId(null)
                    }).catch((error) => {
                        toast.error(error.response.msg)
                    })
                Swal.fire({
                    title: "Deleted!",
                    text: "Your Record has been deleted.",
                    icon: "success"
                });
            }
        });

    }
    useEffect(() => {
        userView()
    }, [cId])
    return (
        <>
            <ToastContainer />
            <div className="min-h-screen bg-gray-100 p-8">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Left Side - Form */}
                    <form action="" onSubmit={userAdd}>
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h2 className="text-xl font-semibold mb-6">
                                User Registration
                            </h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Name
                                    </label>
                                    <input
                                        value={userValue.name}
                                        onChange={(e) => {
                                            let obj = { ...userValue }
                                            obj['name'] = e.target.value
                                            setuserValue(obj)
                                        }}
                                        type="text"
                                        placeholder="Enter name"
                                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Email
                                    </label>
                                    <input
                                        value={userValue.email}
                                        onChange={(e) => {
                                            let obj = { ...userValue }
                                            obj['email'] = e.target.value
                                            setuserValue(obj)
                                        }}
                                        type="email"
                                        placeholder="Enter email"
                                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Phone
                                    </label>
                                    <input
                                        value={userValue.phone}
                                        onChange={(e) => {
                                            let obj = { ...userValue }
                                            obj['phone'] = e.target.value
                                            setuserValue(obj)
                                        }}
                                        type="text"
                                        placeholder="Enter phone number"
                                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="">
                                    <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mx-auto block">
                                        {
                                            cId
                                                ?
                                                '  Update'
                                                :
                                                'Add'
                                        }

                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                    {/* Right Side - Table */}
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-xl font-semibold mb-6">
                            User Details
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse border">
                                <thead className="bg-gray-200">
                                    <tr>
                                        <th className="border px-4 py-2 text-left">Name</th>
                                        <th className="border px-4 py-2 text-left">Email</th>
                                        <th className="border px-4 py-2 text-left">Phone</th>
                                        <th className="border px-4 py-2 text-left">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        userData.length >= 1
                                            ?
                                            userData.map((value, index) => {
                                                let { _id, email, phone, name } = value
                                                return (
                                                    <tr key={index} className="hover:bg-gray-50">
                                                        <td className="border px-4 py-2">{name}</td>
                                                        <td className="border px-4 py-2">{email}</td>
                                                        <td className="border px-4 py-2">{phone}</td>
                                                        <td className="border px-4 py-2 space-x-2">
                                                            <button
                                                                onClick={() => userSingleView(_id)}
                                                                className="text-blue-600 hover:underline">
                                                                Edit
                                                            </button>
                                                            <button
                                                                onClick={() => userDelete(_id)}
                                                                className="text-red-600 hover:underline">
                                                                Delete
                                                            </button>
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                            :
                                            <tr ><td colSpan={5} className='text-center'>User Detials Not Found</td></tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}
