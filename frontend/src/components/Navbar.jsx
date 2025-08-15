import React from 'react'
import { Button, Container, HStack, Flex, Text } from "@chakra-ui/react"
import { Link } from 'react-router-dom'
import { PlusSquare } from "lucide-react";
import { useColorMode } from "@chakra-ui/react"
import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";
import { useProductStore } from '../store/product';

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();
 
  return (
  <Container maxW={"1140px"} px={4}>
    <Flex
      h={16}
      alignItems={"center"}
      justifyContent={"space-between"}
      flexDir={{
        base: "column",
        sm: "row"
      }}
    >

      <Text
          fontSize={{ base: "22", sm: "28" }}
  fontWeight={"bold"}
  textTransform={"uppercase"}
  textAlign={"center"}
 
  color="teal.400"
      >
        <Link to={"/"}> Product Store 🛒 </Link>
      </Text>

      <HStack spacing={2} alignItems={"center"}>
        <Link to={"/create"}>
          <Button>
            <PlusSquare size={20} />
          </Button>
        </Link>
        <Button onClick={toggleColorMode}>
          {colorMode === "light" ? <IoMoon/> : <LuSun size ="20"/>}

        </Button>

      </HStack>

    </Flex>
  </Container>
  ) 
}

export default Navbar
