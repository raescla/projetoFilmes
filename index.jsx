import { Image, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { filmes } from "../../lib/filmes";
import { styles } from "../../styles/home";
import {router} from "expo-router";

export default function App() {
    const destacado = filmes[0];
    const banner = "https://i.ibb.co/KcHXBmLC/Mask-Group.png";

    function irExplorer() {
        router.push("/explorer");
    }

    
return (
        <View style={styles.container}>
            <View style={{flexDirection: 'row'}}>
            <Text style={styles.title}>Stream</Text>
            <Text style={styles.subtitle}>Em todo lugar</Text>
            </View>

            <TouchableOpacity 
            onPress={() => router.push("/trailers/0")}
            atciveOpacity={0.75}>
                <Image
                source={{
                    uri:banner,
                }}
                style={{width: "100%", height: "200", borderRadius: 24, marginVertical: 16}}
                />
            </TouchableOpacity>

             <Text style={styles.subtitle}>Trending</Text>

             <ScrollView
             horizontal
             style={{flexGrow:0}}
             contentContainerStyle={{ gap: 16, marginTop: 16 }}
            >
                {filmes.map((filme, index) => (
                    <View key={filme.titulo + index}>
                        <Image
                        source={{uri: filme.capa}}
                        style={{width:270, height:360, borderRadius:24, }}
                        />
                    </View>
                ))}

             </ScrollView>

        </View>
    )
}



            // <Text style={styles.title}>Home</Text>
            // <Text style={styles.subtitle}>Você está acessando a rota Home</Text>

            // <Link href={"/explorer"}>
            // <Text style={styles.link}>Ir para explorer</Text>
            // </Link>


            // <TouchableOpacity onPress={irExplorer}>
            //     <Text style={styles.link}>Ir para explorer</Text>
            // </TouchableOpacity>