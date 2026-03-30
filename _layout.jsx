import { Tabs } from "expo-router";
import Feather from "@expo/vector-icons/Feather";
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import {useEffect} from 'react';

SplashScreen.preventAutoHideAsync();

export default function Layout() {
    const [loaded, error] = useFonts({
    'Lato-Regular': require('../../../assets/fonte/Lato-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }
    return (
        <Tabs> 
            <Tabs.Screen
            name="configurar"
            options={{
                tabBarIcon: ({color, size}) => <Feather name="settings" size={size} color={color} />, 
                title:"Configurações",
            }}
            />

            <Tabs.Screen
            name="index"
            options={{
                tabBarIcon: ({color, size}) => <Feather name="home" size={size} color={color} />, 
                title:"Home",
            }}
            />
             <Tabs.Screen
            name="explorer"
             options={{
                tabBarIcon: ({color, size}) => <Feather name="play" size={size} color={color} />,
                title:"Explorer",
            }}
            />     
            
        </Tabs>
    )
}




// import { Stack } from "expo-router"


// export default function Layout() {
//     return (

//         // <Stack screenOptions={{   // para configurar geral
            
//         // }}></Stack>




//         <Stack screenOptions>

//             <Stack.Screen
//             name="index"
//             options={{
//                     title: "Tela Principal",
//                     animation: "slide_from_right"
//                 } } 
//                 />

//             <Stack.Screen
//             name="explorer" 
//             options={{
//                 title: "Explorer",
//                 headerTintColor: "#ff0000",
//                 animation: "slide_from_right"
//             } } 
//             />


//         </Stack>

//     )
// }