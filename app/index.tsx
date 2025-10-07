import { Text, View, Image, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <View style={styles.content}>
        <Image
          source={require('../assets/images/Gui.png')}
          style={styles.image}
        />
        <Text style={styles.name} >Guilherme Tavares Hentges</Text>
        <Text style={styles.text}>Estudante de Ciência da Computação , apaixonado por tecnologia e inovação.
              Tenho habilidade em programação, comunicação, Web Design, Canva e Pacote Office que desenvolvi durante a minha trajetória acadêmica e profissional.
        </Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#222',
  },
  content:{
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#007ced',
    marginInline: 20,
    borderRadius: 10,
    paddingBlock: 30,
  },
  text: {
    fontSize: 12,
    marginBottom: 20,
    textAlign: 'center',
    paddingInline: 20,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
});
