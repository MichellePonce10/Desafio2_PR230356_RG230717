import React from "react";
import { StyleSheet, Text, Image, ScrollView, View, TouchableHighlight } from "react-native";
import { Card } from "react-native-elements";


const Comida_Tipica = [
  {
    id: "1",
    ComidaTipica: "Pupusas",
    descripción: "Tortillas rellenas de queso, frijoles o chicharrón, servidas con curtido y salsa de tomate. Icono culinario de El Salvador.",
    img: "https://cdn7.kiwilimon.com/recetaimagen/2806/960x640/25790.jpg.jpg",
    Ingredientes: "Masa de maíz o arroz, queso, frijoles refritos, chicharrón, loroco (opcional); curtido (repollo, zanahoria, vinagre, especias) y salsa de tomate.",
    RegionOrigen: "El Salvador (originarias de comunidades indígenas pipiles, especialmente en la zona central y occidental del país).",
    Precio: "Entre $0.50 y $1.50 USD por unidad (dependiendo del tipo y relleno).",
    categoria: "Platillo típico / Comida nacional.",
  },
  {
    id: "2",
    ComidaTipica: "Sopa de Caracol:",
    descripción: "Sopa cremosa de caracol en leche de coco con yuca y plátano, representativa de la gastronomía garífuna.",
    img: "https://recetas.encolombia.com/wp-content/uploads/2012/12/Sopa-de-Caracol-Recetas.jpg",
    Ingredientes: "Caracol de mar (concha reina), leche de coco, yuca, plátano verde, especias (cilantro, ajo, cebolla), chile dulce o pimiento, achiote, y a veces arroz como acompañante.",
    RegionOrigen: "Belice, especialmente en comunidades garífunas de la costa caribeña.",
    Precio: "Entre $6.00 y $12.00 USD por plato (según el lugar, debido al costo del caracol).",
    categoria: "Platillo típico / Sopa tradicional caribeña",
  },
  {
    id: "3",
    ComidaTipica: "Pepián",
    descripción: "Guiso tradicional guatemalteco de chiles, tomates y especias, acompañado de pollo, res o cerdo.",
    img: "https://www.atastefortravel.ca/wp-content/uploads/2020/09/Guatemala-National-Dish-Pepian-de-Pollo-.jpg",
    Ingredientes: "Pollo, res o cerdo, tomates, chiles secos (pasa, guaque), miltomate, ajonjolí, pepitoria, pan o tortilla, papa, zanahoria, güisquil (chayote), ejotes, especias y condimentos.",
    RegionOrigen: "Guatemala, especialmente la región central (departamentos como Sacatepéquez y Chimaltenango).",
    Precio: "Entre $3.00 y $8.00 USD en comedores típicos o restaurantes",
    categoria: "Platillo típico / Estofado tradicional.",
  },
  {
    id: "4",
    ComidaTipica: "Baleadas",
    descripción: "Tortilla de harina rellena de frijoles, queso y mantequilla, con variantes que incluyen huevo, carne o aguacate.",
    img: "https://hl-grocery-prod-master.imgix.net/imgix/recipes/0861911088a0049fd8f7979b7f65dd98faceca6e",
    Ingredientes: "Harina de trigo, agua, sal, aceite o manteca (para la tortilla); frijoles refritos, queso rallado, mantequilla; opcionales: huevo, carne, aguacate, chorizo.",
    RegionOrigen: "Honduras, especialmente la zona norte del país (departamento de Cortés y alrededores).",
    Precio: "Entre $1.00 y $3.00 USD cada una (dependiendo del tipo y rellenos).",
    categoria: "Platillo típico / Comida callejera tradicional.",
  },
  {
    id: "5",
    ComidaTipica: "Gallo Pinto:",
    descripción: "Mezcla de arroz y frijoles sazonados, típica del desayuno centroamericano, acompañada de queso o plátano frito.",
    img: "https://mojo.generalmills.com/api/public/content/9OWfC6hFEkW5MmG3jTPP5w_gmi_hi_res_jpeg.jpeg?v=9cc54784&t=16e3ce250f244648bef28c5949fb99ff",
    Ingredientes: "Arroz, frijoles rojos, cebolla, aceite o manteca, sal y especias (cilantro, chile dulce o pimiento opcional).",
    RegionOrigen: "Nicaragua (consumido también en toda Centroamérica, pero símbolo nacional de la gastronomía nicaragüense).",
    Precio: "Aproximadamente $2.00 – $5.00 USD en comedores típicos (dependiendo de acompañamientos).",
    categoria: "Platillo típico / Desayuno tradicional.",
  },
  {
    id: "6",
    ComidaTipica: "Rondón",
    descripción: "Sopa afrocaribeña de mariscos y tubérculos, tradicional de la provincia de Limón en Costa Rica.",
    img: "https://cms.travelnoire.com/wp-content/uploads/2023/02/Rondon_Limon.png",
    Ingredientes: "Pescado o mariscos (camarón, cangrejo), plátano verde, yuca, ñame (opcional), leche de coco, culantro (cilantro), cebolla, ajo, ají chombo (opcional), sal y pimienta",
    RegionOrigen: "El Rondón es un platillo típico de Costa Rica, especialmente de la provincia de Limón, en la región del Caribe costarricense.",
    Precio: "Aproximadamente ₡6,000–₡7,000 por porción en restaurantes típicos.",
    categoria: "sopa/guiso tradicional, de origen afrocaribeño, servido como plato fuerte.",
  },
  {
    id: "7",
    ComidaTipica: "El Sancocho",
    descripción: "Sopa espesa con carne y tubérculos, plato fuerte típico y nutritivo de Panamá.",
    img: "https://cdn.britannica.com/73/252273-050-DC869D4D/sancocho-stew-Colombia.jpg",
    Ingredientes: "Gallina de patio (gallina criolla, se prefiere sobre el pollo por su sabor más fuerte),Ñame (tubérculo indispensable en la receta, le da espesor a la sopa),Yuca (en algunas versiones),Maíz tierno en trozos (opcional según la región),Culantro (culantro cimarrón o de olor) → da el sabor característico,Cebolla,Ajo,Ají chombo (picante) → típico en el Caribe panameño,Sal y pimienta al gusto,Agua para hervir y formar el caldo",
    RegionOrigen: "Panama",
    Precio: "Restaurantes populares: El precio del sancocho panameño puede variar entre $4.00 y $5.00 en fondas y cafeterías locales,Restaurantes más exclusivos: En lugares como Aya la Vida en Casco Antiguo, el precio puede llegar hasta $37.00.",
    categoria: "El Sancocho panameño es un platillo típico de Panamá, categoría sopa/guiso tradicional, servido como plato fuerte."
  },
  {
    id: "8",
    ComidaTipica: "El Mole",
    descripción: "Salsa mexicana de chiles y especias, a veces con chocolate, que acompaña carnes y tortillas.",
    img: "https://www.daisybrand.com/wp-content/uploads/2019/12/huaraches-770x628_2932.jpg",
    Ingredientes: "Masa de maíz, frijoles refritos, nopales, salsa, queso fresco, crema, lechuga, carne asada o pollo (según la preparación).",
    RegionOrigen: "Ciudad de México (aunque su consumo se ha extendido a todo el país).",
    Precio: "Aproximadamente entre 30 y 60 MXN por pieza en puestos o restaurantes típicos.",
    categoria: "Antojito mexicano "
  },
];


const Comida = ({ navigation, item }) => {
  return (
    <Card containerStyle={styles.card}>
      <Text style={styles.tituloplatillo}>{item.ComidaTipica}</Text>
      <Image style={styles.image} source={{ uri: item.img }} />
      <Text style={styles.generalimportante}>Descripción</Text>
      <Text style={styles.general}>{item.descripción}</Text>
      <TouchableHighlight
        style={styles.btn}
        onPress={() => navigation.navigate("Details", { platillo: item })}
      >
        <Text style={styles.textoSubmit}>Más información del Platillo</Text>
      </TouchableHighlight>

    </Card>
  );
};

export default function Principal({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Card containerStyle={styles.headerCard}>
        <Text style={styles.titulo}>Comida Típica</Text>
        <Text style={styles.subtitulo}>
          Bienvenidos, un recorrido por los platillos típicos de Centroamérica y México
        </Text>
      </Card>
      {Comida_Tipica.map((item) => (
        <Comida key={item.id} item={item} navigation={navigation} />
      ))}
      <View style={styles.footer}>
        <Text style={styles.footerText}>🌎 Centroamérica y México</Text>
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafc",
  },
  headerCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    backgroundColor: "#12376b",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  titulo: {
    fontSize: 35,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
    fontFamily: "Sans-serif",
  },
  subtitulo: {
    fontSize: 18,
    color: "#e0e0e0",
    textAlign: "center",
    fontFamily: "Arial",
    fontWeight: "bold",
  },
  card: {
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
    backgroundColor: "#fff",
  },
  tituloplatillo: {
    fontSize: 24,
    color: "#12376b",
    fontWeight: "bold",
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  general: {
    fontSize: 19,
    color: "#000",
    marginBottom: 10,
    lineHeight: 22,
    textAlign: "justify",
  },
  footer: {
    backgroundColor: "#12376b",
    padding: 15,
    marginTop: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  generalimportante: {
    fontSize: 19,
    color: "#095353ff",
    marginBottom: 10,
    lineHeight: 22,
    textAlign: "left",
    fontWeight: "bold",
  },
  textoSubmit: {
    color: "#FFF",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 17,
  },
  btn: {
    padding: 10,
    backgroundColor: "#12376b",
    marginVertical: 10,
  },
});