import React, { useEffect } from 'react'
import { Container, SimpleGrid, Text, VStack, Box, Image, Heading, HStack, IconButton } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../store/product';
import { FiEdit, FiTrash2 } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const { fetchProducts, products, deleteProduct } = useProductStore();
  const [alertMessage, setAlertMessage] = React.useState(null);
  const textColor = 'gray.600';
  const bg = 'white';

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  console.log("products", products);
  console.log("deleteProduct function:", deleteProduct);
  console.log("useProductStore contents:", useProductStore());


  const handleDeleteProduct = async (pid) => {
  if (!deleteProduct) {
      console.error("deleteProduct function is not available in the store");
      setAlertMessage({
        type: 'error',
        message: 'Delete function is not available. Please check your store configuration.'
      });
      setTimeout(() => setAlertMessage(null), 3000);
      return;
    }

    //  ADDED: Try-catch block for error handling
    try {
      const result = await deleteProduct(pid);
      //  ADDED: Flexible result handling for different return formats
      const success = result?.success ?? result ?? false;
      const message = result?.message ?? (success ? 'Product deleted successfully!' : 'Failed to delete product');
      
      setAlertMessage({
        type: success ? 'success' : 'error',
        message: message
      });
    } catch (error) {
      //  ADDED: Error catch and logging
      console.error("Error deleting product:", error);
      setAlertMessage({
        type: 'error',
        message: 'An error occurred while deleting the product'
      });
    }

    // Auto-hide alert after 3 seconds
    setTimeout(() => {
      setAlertMessage(null);
    }, 3000);
  };

  return (
    <Container maxW='container.xl' py={12}>
      <VStack spacing={8}>
        {/* Alert Message */}
        {alertMessage && (
          <Box
            width="100%"
            p={4}
            borderRadius="md"
            bg={alertMessage.type === 'success' ? 'green.100' : 'red.100'}
            border="1px solid"
            borderColor={alertMessage.type === 'success' ? 'green.300' : 'red.300'}
            color={alertMessage.type === 'success' ? 'green.800' : 'red.800'}
          >
            <Text fontWeight="bold">
              {alertMessage.type === 'success' ? '✅ Success!' : '❌ Error!'}
            </Text>
            <Text>{alertMessage.message}</Text>
          </Box>
        )}

        <Text fontSize={"30"}
          fontWeight={"bold"}
          bgColor={'cyan.400'}
          bgClip={"text"}
          textAlign={"center"}
        >
          Current Products 🚀
        </Text>
        {products.length > 0 && (
          <SimpleGrid
            columns={{
              base: 1,
              md: 2,
              lg: 3
            }}
            spacing={10}
            w={"full"}
          >
            {products.map((product) => (
              <Box
                key={product._id}
                shadow='lg'
                rounded='lg'
                overflow='hidden'
                transition='all 0.3s'
                _hover={{ transform: 'translateY(-5px)', shadow: 'xl' }}
                bg={bg}
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  h={48}
                  w='full'
                  objectFit='cover'
                />

                <Box p={4}>
                  <Heading as='h3' size='md' mb={2}>
                    {product.name}
                  </Heading>

                  <Text fontWeight='bold' fontSize='xl' color={textColor} mb={4}>
                    ${product.price}
                  </Text>

                  <HStack spacing={2}>
                    <IconButton
                      icon={<FiEdit />}
                      onClick={() => {
                        console.log('Edit product:', product._id);
                      }}
                      colorScheme='blue'
                      size='sm'
                    />
                    <IconButton
                      icon={<FiTrash2 />}
                      onClick={() => handleDeleteProduct(product._id)}
                      colorScheme='red'
                      size='sm'
                    />
                  </HStack>
                </Box>
              </Box>
            ))}
{products.map((product)=>(
  <ProductCard key={product._id} product={product}/>
))}
          </SimpleGrid>
        )}

        {products.length === 0 && (
          <Text fontSize='xl' textAlign={"center"} fontWeight='bold' color='grey.500'>
            No Products found 😥{" "}
            <Link to={"/create"}>
              <Text as='span' color='blue.500' _hover={{ textDecoration: "underline" }}>
                Create a Product
              </Text>
            </Link>
          </Text>
        )}
      </VStack>
    </Container>
  );
};

export default HomePage
