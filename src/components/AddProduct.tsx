import { useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";

function AddProduct() {
    const { register } = useForm();
    const { handleSubmit } = useForm();

    // store Values
    const [values, setValues] = useState({
        proId: "",
        proName: "",
        proPrice: "",
        proStock: "",
        proCategory: ""
    });

    // Hanlde Change Of Form Element
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setValues((prev) => ({
            ...prev,
            [e.target.name]: [e.target.value]
        }));
    }

    // Submit Form
    const submit = (e: ChangeEvent<HTMLFormElement>) => {
        e.preventDefault();
        localStorage.setItem(e.target.name, JSON.stringify(e.target.value));
    }

    return (
        <div className="flex justify-center bg-gray-200 p-6">
            <div className="w-full max-w-xs py-8">

                {/* Form Section */}
                <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 border-2 border-solid border-blue-700" onSubmit={() => handleSubmit(submit as any)}>
                    <div className="mb-4">
                        <label className="block text-blue-700 text-sm font-bold mb-2"> Product Id </label>
                        <input {...register("proId", {
                            onChange: handleChange,
                            value: values.proId
                        })}
                            className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline" placeholder="Product Id" />
                    </div>

                    {/* Product Name */}
                    <div className="mb-4">
                        <label className="block text-blue-700 text-sm font-bold mb-2"> Product Name </label>
                        <input {...register("proName", {
                            onChange: handleChange,
                            value: values.proName
                        })} className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline" placeholder="Product Name" />
                    </div>

                    {/* Product Price */}
                    <div className="mb-4">
                        <label className="block text-blue-700 text-sm font-bold mb-2"> Product Price </label>
                        <input {...register("proPrice", {
                            onChange: handleChange,
                            value: values.proPrice
                        })} className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline" placeholder="Product Price" />
                    </div>

                    {/* Product Stock */}
                    <div className="mb-4">
                        <label className="block text-blue-700 text-sm font-bold mb-2"> Product Stock </label>
                        <input {...register("proStock", {
                            onChange: handleChange,
                            value: values.proStock
                        })} className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline" placeholder="Product Stock" />
                    </div>

                    {/* Product Category */}
                    <div className="mb-4">
                        <label className="block text-blue-700 text-sm font-bold mb-2"> Product Category </label>
                        <select {...register("proCategory", { onChange: handleChange})} className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline">
                            <option value="">Select Category</option>
                            <option value="Clothing">Clothing</option>
                            <option value="Sport">Sport</option>
                            <option value="Cosmatic">Cosmatic</option>
                            <option value="Daily Grocery">Daily Grocery</option>
                        </select>
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="text-white bg-blue-800 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-base text-sm px-4 py-2 text-center">Submit</button>
                </form>
            </div>
        </div>
    );
}

export default AddProduct;