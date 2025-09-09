import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Pantalla from "./src/componentes/Principal";
import Detalles from "./src/componentes/Detalles";



const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Home" 
          component={Pantalla} 
          options={{ title: "Comida Típica" }} 
        />
        <Stack.Screen 
          name="Details" 
          component={Detalles} 
          options={{ title: "Detalles del Platillo" }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
