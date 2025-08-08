import React, { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [sortAsc, setSortAsc] = useState(true);




  const [editingProduct, setEditingProduct] = useState(null);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editCategory, setEditCategory] = useState('');

 
  const [searchTerm, setSearchTerm] = useState('');




  
 const fetchProducts = async () => {
  try {
    const response = await fetch('http://localhost:8080/api/products');

    if (response.ok) {
      const data = await response.json();
      setProducts(data);
    } else {
      alert(`Failed to fetch products. Server responded with status: ${response.status}`);
      console.error('Fetch failed with status:', response.status);
    }
  } catch (error) {
    alert('Oops! There was a problem loading the products.');
    console.error('Fetch products error:', error);
  }
};



  useEffect(() => {
    fetchProducts();
  }, []);


  
 const addProduct = async (e) => {
  e.preventDefault();

  
  if (!name.trim() || !price) {
    alert('Please enter a valid product name and price.');
  } else {
    
    const newProduct = {
      name: name.trim(),
      price: parseFloat(price),
      description: description.trim(),
      category: category.trim(),
    };

    try {
      
      const response = await fetch('http://localhost:8080/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      });

      if (response.ok) {
        alert('Product added successfully!');

        setName('');
        setPrice('');
        setDescription('');
        setCategory('');

        
        fetchProducts();
      } else {
        
        alert('Failed to add product. Please try again.');
        console.error('Add product failed with status:', response.status);
      }
    } catch (error) {
     
      alert('Error adding product. Please check your connection and try again.');
      console.error('Error adding product:', error);
    }
  }
};

  
const deleteProduct = async (id) => {
  try {
  
    const response = await fetch(`http://localhost:8080/api/products/${id}`, {
      method: 'DELETE',
    });

   
    if (response.ok) {
    
      fetchProducts();
    } else {
      
      alert('Failed to delete product. Please try again.');
      console.error('Delete product failed with status:', response.status);
    }
  } catch (error) {
    
    alert('Error deleting product. Please check your connection and try again.');
    console.error('Error deleting product:', error);
  }
};

  
  const startEditing = (product) => {
    setEditingProduct(product);
    setEditName(product.name || '');
    setEditPrice(product.price || '');
    setEditDescription(product.description || '');
    setEditCategory(product.category || '');
  };


const updateProduct = async (e) => {
  e.preventDefault();

 
  if (!editName.trim() || !editPrice) {
    alert('Please enter valid name and price');
    return;
  }

 
  const updatedProduct = {
    name: editName.trim(),
    price: parseFloat(editPrice),
    description: editDescription.trim(),
    category: editCategory.trim(),
  };

  try {
    
    const response = await fetch(
      `http://localhost:8080/api/products/${editingProduct.id || editingProduct._id}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProduct),
      }
    );

   
    if (response.status === 200) {
     
      alert('Product updated successfully!');
      setEditingProduct(null);
      fetchProducts();
    } else {
     
      throw new Error('Failed to update product');
    }
  } catch (error) {
   
    alert('Error updating product');
    console.error('Update error:', error);
  }
};


 
const sortedProducts = [...products].sort((a, b) => {
  if (sortAsc) {
    
    return a.price - b.price;
  } else {
    
    return b.price - a.price;
  }
});

 
const toggleSort = () => {
  
  setSortAsc(!sortAsc);
};



const filteredProducts = sortedProducts.filter((product) => {
  
  const name = product.name ? product.name.toLowerCase() : '';
  const category = product.category ? product.category.toLowerCase() : '';
  const search = searchTerm.toLowerCase();


  if (name.includes(search) || category.includes(search)) {
    return true;
  } else {
    return false;
  }
});

  return (
    <div style={{ maxWidth: 900, margin: 'auto', padding: 20 }}>
      <h1>Product Management</h1>

      {/* Add Product Form */}
      <form
        onSubmit={addProduct}
        style={{ marginBottom: 30, display: 'flex', flexWrap: 'wrap', gap: '10px' }}
      >
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: 8, flex: '1 1 40%' }}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          min="0"
          step="0.01"
          required
          style={{ padding: 8, flex: '1 1 20%' }}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: 8, flex: '1 1 60%' }}
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: 8, flex: '1 1 30%' }}
        />
        <button type="submit" style={{ padding: '8px 15px', flex: '0 0 auto' }}>
          Add Product
        </button>
      </form>

      {/* Edit Product Form */}
      {editingProduct && (
        <form
          onSubmit={updateProduct}
          style={{
            marginBottom: 30,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            background: '#f9f9f9',
            padding: 16,
            borderRadius: 8,
          }}
        >
          <h3>Edit Product: {editingProduct.name}</h3>
          <input
            type="text"
            placeholder="Product Name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            required
            style={{ padding: 8, flex: '1 1 40%' }}
          />
          <input
            type="number"
            placeholder="Price"
            value={editPrice}
            onChange={(e) => setEditPrice(e.target.value)}
            min="0"
            step="0.01"
            required
            style={{ padding: 8, flex: '1 1 20%' }}
          />
          <input
            type="text"
            placeholder="Description"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            style={{ padding: 8, flex: '1 1 60%' }}
          />
          <input
            type="text"
            placeholder="Category"
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            style={{ padding: 8, flex: '1 1 30%' }}
          />
          <button type="submit" style={{ padding: '8px 15px', flex: '0 0 auto' }}>
            Update
          </button>
          <button
            type="button"
            style={{ padding: '8px 12px', marginLeft: 8 }}
            onClick={() => setEditingProduct(null)}
          >
            Cancel
          </button>
        </form>
      )}

      {/* Search and Sort Controls */}
      <div style={{ marginBottom: 15, display: 'flex', alignItems: 'center', gap: '12px' }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name or category"
          style={{ padding: 8, width: '60%', borderRadius: 4, border: '1px solid #ccc' }}
        />
        <button onClick={toggleSort} style={{ padding: '6px 12px' }}>
          Sort by price: {sortAsc ? 'Low to High' : 'High to Low'}
        </button>
      </div>

      {/* Displaying all products */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-start' }}>
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id || product._id}
              product={product}
              onDelete={deleteProduct}
              onEdit={startEditing}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;