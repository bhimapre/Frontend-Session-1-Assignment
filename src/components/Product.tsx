import { Table, TableBody, TableContainer, TableHead, TableRow, TableCell, Paper, Button } from "@mui/material";

function Product() {

    // Fetch Data From the LocalStorage
    const getForm = () => {
        const storeValue = localStorage.getItem("product");
        if (!storeValue) {
            return {
                proId: "",
                proName: "",
                proPrice: "",
                proStock: "",
                proCategory: "",
            }
        }
        return JSON.parse(storeValue);
    }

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

    // Create Table Data
    const product = getForm();

    const rows = [createData(product.proId, product.proName, Number(product.proPrice), Number(product.proStock), product.proCategory)]

    return (
        <div className="bg-gray-200 p-6">
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell align="center">Product Id</TableCell>
                            <TableCell align="center">Product Name</TableCell>
                            <TableCell align="center">Product Price</TableCell>
                            <TableCell align="center">Product Cate</TableCell>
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
                                    <TableCell align="center">{row.proPrice}</TableCell>
                                    <TableCell align="center">{row.proStock}</TableCell>
                                    <TableCell align="center">{row.proCategory}</TableCell>
                                    <TableCell align="center"><Button variant="text">Edit</Button><Button variant="text" color="error">Delete</Button></TableCell>
                                </TableRow>
                            )))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    );
}

export default Product;