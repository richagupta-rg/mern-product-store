import {create} from "zustand"

export const useProductStore = create((set) => ({
    products: [],
    setProducts: (products) => set({ products }),
    createProduct: async (newProduct) => {
        if(!newProduct.name || !newProduct.image || !newProduct.price) {
         return {success:false, message:"PLease fill in all fields."}
        
        }
        try{
         const res = await fetch("/api/products", {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(newProduct)
         })

         if (!res.ok) {
                // Try to get error message from response
                let errorMessage = `HTTP error! status: ${res.status}`;
                try {
                    const errorData = await res.json();
                    errorMessage = errorData.message || errorMessage;
                } catch {
                    // If JSON parsing fails, use the status message
                    errorMessage = `Server error: ${res.status} ${res.statusText}`;
                }
                return {success: false, message: errorMessage};
            }

         const data = await res.json();
         set((state) => ({products:[...state.products, data.data] }));
         return { success: true, message:"Product created successfully"}
    } catch (error) {
            console.error("Error creating product:", error);
            return {success: false, message: "Network error. Please try again."}
        }
    },
    fetchProducts: async () => {
        try {
            const res = await fetch("/api/products");
            
            if (!res.ok) {
                console.error(`Failed to fetch products: ${res.status} ${res.statusText}`);
                // Don't update products on error, keep existing state
                return {success: false, message: `Failed to fetch products: ${res.status}`};
            }

            // Check if response has content
            const text = await res.text();
            if (!text) {
                console.error('Empty response from server');
                return {success: false, message: 'Empty response from server'};
            }

            // Parse JSON
            const data = JSON.parse(text);
            set({ products: data.data || [] });  
            return {success: true, message: 'Products fetched successfully'};
            
        } catch (error) {
            console.error("Error fetching products:", error);
            // Don't clear existing products on error
            return {success: false, message: "Failed to fetch products. Please try again."};
        }
    },
    deleteProduct: async (pid) => {
        const res = await fetch(`/api/products/${pid}`, {
            method: "DELETE",
        });
        const data = await res.json();
        if(!data.success) return { success: false, message: data.message };

        set(state => ({ products: state.products.filter(product => product._id !== pid) }));
        return { success: true, message: data.message };
    },
    updateProduct: async (pid, updateProduct) => {
        const res = await fetch(`/api/products/${pid}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedProduct),
        });
        const data = await res.json();
        if(!data.success) return { success: false, message: data.message };
        set((state) => ({
            products: state.products.map((product) => (product._id === pid ? data.data : product)),
        }));

        return { success: true, message: data.message };
    }
}));
