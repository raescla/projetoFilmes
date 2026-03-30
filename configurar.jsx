import {Link, useRouter} from "expo-router"
import { StyleSheet, View, Text } from "react-native";

export default function Explorer() {
return (
        <View style={styles.container}>
            <Text style={styles.title}>Configurações</Text>
            <Text style={styles.subtitle}>Você está acessando a rota Configurações</Text>

         <Link href={"/"}>
                    <Text style={styles.link}>Ir para Home</Text>
                    </Link>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 50,
        backgroundColor: "#15141F",
    },
    title:{
        fontSize: 24,
        color: "#FFFFFF",
        fontWeight: "700"
    },
    subtitle:{
        fontSize: 18,
        color: "#FFFFFF",
        fontWeight: "300"
    },

    link:{
        // fontSize: 24,
        color: "#1287f5",
        fontWeight: "500"
    }
})