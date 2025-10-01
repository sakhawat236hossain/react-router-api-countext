import React, { useState } from 'react';

const ProductForm = ({ handleAddProduct }) => {
    const [error, setError] = useState("");

    const handelProductSubmit = (e) => {
        e.preventDefault();

        const name = e.target.name.value.trim();
        const price = Number(e.target.price.value);
        const quantity = Number(e.target.quantity.value);

        // validation
        if (name.length === 0) {
            setError("Please provide a product name");
            return;
        } else if (price <= 0) {
            setError("Price cannot be negative or zero");
            return;
        } else if (quantity <= 0) {
            setError("Quantity cannot be negative or zero");
            return;
        }

        const newProduct = { name, price, quantity };
        
    
        handleAddProduct(newProduct);
    
        e.target.reset();
        setError("");
    };

    return (
        <div>
            <h2>Add a Product</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handelProductSubmit}>
                <input type="text" name="name" placeholder="Product name" />
                <br /><br />
                <input type="text" name="price" placeholder="Product price" />
                <br /><br />
                <input type="text" name="quantity" placeholder="Product quantity" />
                <br /><br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default ProductForm;
