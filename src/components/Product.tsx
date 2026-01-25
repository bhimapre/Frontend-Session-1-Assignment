import { Table, TableBody, TableContainer, TableHead, TableRow, TableCell, Paper, Button } from "@mui/material";
import { TrendingUp } from "lucide-react";
import React, { useState } from "react";

type Props = {
    products: any[];
    setProducts: React.Dispatch<React.SetStateAction<any[]>>;
};

function Product({ products, setProducts }: Props) {

    // Search and Category Filter State
    const [searchTerm, setSearchTerm] = useState<any>("");
    const [selectedCategory, setSelectedCategory] = useState<string>("All");

    // Filter Products
    const filteredProducts = products.filter((p) => {
        const matchName = p.proName.includes(searchTerm);

        const matchCategory = selectedCategory === "All" || p.proCategory === selectedCategory;

        return matchName && matchCategory;
    })

    // Create Table Field Name
    function createData(
        proId: string,
        proName: string,
        proPrice: number,
        proStock: number,
        proCategory: string,
    ) {
        return { proId, proName, proPrice, proStock, proCategory }
    }

    const rows = filteredProducts.map((p: any) => createData(p.proId, p.proName, Number(p.proPrice), Number(p.proStock), p.proCategory));

    // Delete Product
    const handleDelete = (id: string) => {
        const alert = window.confirm("Are you sure you want to delete this product?")
        if (!alert) return;

        const updateList = products.filter((p) => p.proId !== id);
        localStorage.setItem("products", JSON.stringify(updateList));
        setProducts(updateList);
    }

    return (
        <>
            {/* Filter Logic */}
            <div className="flex gap-4 p-4 bg-gray-200">
                <input type="text"
                    placeholder="Search Product by Name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border px-3 py-2 rounded w-full" />

                <select value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="border px-3 py-2 rounded w-full">
                    <option value="All">Select Category</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Sport">Sport</option>
                    <option value="Cosmatic">Cosmatic</option>
                    <option value="Daily Grocery">Daily Grocery</option>
                </select>
            </div>

            <div className="bg-gray-200 p-6">
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell align="center">Product Id</TableCell>
                                <TableCell align="center">Product Name</TableCell>
                                <TableCell align="center">Product Price</TableCell>
                                <TableCell align="center">Product Stock</TableCell>
                                <TableCell align="center">Category</TableCell>
                                <TableCell align="center">Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rows.length === 0 ? (
                                <TableRow>
                                    <TableCell align="center">
                                        No Product Found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                rows.map((row) => (
                                    <TableRow key={row.proId}>
                                        <TableCell component="th" scope="row" align="center">
                                            {row.proId}
                                        </TableCell>
                                        <TableCell align="center">{row.proName}</TableCell>
                                        <TableCell align="center"><div className="flex items-center justify-center gap-2"><span>{row.proPrice}</span>{row.proPrice > 1000 && (<TrendingUp size={18} className="text-green-600" />)}</div></TableCell>
                                        <TableCell align="center" sx={{ color: row.proStock === 0 ? "red" : row.proStock < 20 ? "orange" : "black" }}>{row.proStock}</TableCell>
                                        <TableCell align="center">{row.proCategory}</TableCell>
                                        <TableCell align="center"><Button variant="text">Edit</Button><Button onClick={() => handleDelete(row.proId)} variant="text" color="error">Delete</Button></TableCell>
                                    </TableRow>
                                )))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </>
    );
}

export default Product;