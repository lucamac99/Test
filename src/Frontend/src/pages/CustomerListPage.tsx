import {useState, useEffect} from "react";
import { Typography, Table, Box, TextField, TableHead, TableCell, TableRow, TableBody, Paper } from "@mui/material";

interface CustomerListProps {
    id: number;
    name: string;
    address: string;
    email: string;
    phone: string;
    iban: string;
    customerCategory?: {
        code: string;
        description: string;
    };
}

export default function CustomerListPage() {
  const [list, setList] = useState<CustomerListProps[]>([]);
  const [searchText, setSearchText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const fetchCustomers = async (search?: string) => {
    setLoading(true);
    try {
      const url = search 
        ? `/api/customer/list?SearchText=${encodeURIComponent(search)}`
        : "/api/customer/list";
      
      const response = await fetch(url);
      const data = await response.json();
      setList(data as CustomerListProps[]);
    } catch (error) {
      console.error("Error fetching customers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchText(value);
    
    // Debounce the search to avoid too many API calls
    const timeoutId = setTimeout(() => {
      fetchCustomers(value);
    }, 300);

    return () => clearTimeout(timeoutId);
  };

    return (
        <>
            <Typography variant="h4" sx={{ textAlign: "center", mt: 4, mb: 4 }}>
                Customers
            </Typography>

            <Box sx={{ mb: 3, display: "flex", justifyContent: "center" }}>
                <TextField
                label="Search customers (Name or Email)"
                variant="outlined"
                value={searchText}
                onChange={handleSearchChange}
                sx={{ minWidth: 300 }}
                placeholder="Type to search..."
                />
            </Box>
            {
                loading ?
                    <Typography variant="h5" sx={{ textAlign: "center", mt: 4, mb: 4 }}>
                        Loading...
                    </Typography>
                :     
                    <Paper>
                        <Table sx={{ minWidth: 650 }} size="small" aria-label="customers table">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Name</TableCell>
                                    <TableCell>Address</TableCell>
                                    <TableCell>Email</TableCell>
                                    <TableCell>Phone</TableCell>
                                    <TableCell>IBAN</TableCell>
                                    <TableCell>Category Code</TableCell>
                                    <TableCell>Category Description</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {list.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={7} sx={{ textAlign: "center" }}>
                                            No customers found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    list.map((row: CustomerListProps) => (
                                        <TableRow
                                            key={row.id}
                                            sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                                        >
                                            <TableCell>{row.name}</TableCell>
                                            <TableCell>{row.address}</TableCell>
                                            <TableCell>{row.email}</TableCell>
                                            <TableCell>{row.phone}</TableCell>
                                            <TableCell>{row.iban}</TableCell>
                                            <TableCell>{row.customerCategory?.code || "-"}</TableCell>
                                            <TableCell>{row.customerCategory?.description || "-"}</TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </Paper>
            }
        </>
    )
}