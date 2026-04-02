import { BlurView } from 'expo-blur'
import React from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons';
import EvilIcons from '@expo/vector-icons/EvilIcons';

const coffeeTypes = [
  { id: "1", type: "Mocha", rating: "4.6 (77)", price: "Kes 500", image: require("../../assets/coffee/mocha.png")},
  { id: "2", type: "Cappuccino", rating: "4.8 (98)", price: "Kes 300", image: require("../../assets/coffee/cappuccino.png")},
  { id: "3", type: "Expresso", rating: "4.5 (67)", price: "Kes 400", image: require("../../assets/coffee/expresso.png")},
  { id: "4", type: "Americano", rating: "4.5 (67)", price: "Kes 200", image: require("../../assets/coffee/americano.png")},
  { id: "5", type: "Classic Latte", rating: "4.6 (77)", price: "Kes 800", image: require("../../assets/coffee/latte.png")},  
  { id: "6", type: "Machiatto", rating: "4.6 (77)", price: "Kes 250", image: require("../../assets/coffee/machiatto.png")},

]


function Home({navigation}) {
  return (
    <SafeAreaView style={{ flex: 1}}>
      
      <View style={styles.background} />
      <BlurView  intensity={100} tint='dark' style={styles.glassContainer}>
        <ScrollView style={{ flex: 1, flexDirection: 'column'}}>

        <View style={styles.header}>
          <EvilIcons name="location" size={22} color="#fff" />
          <Text style={styles.locationText}>Mirema Drive, Roysambu   </Text>
          <Ionicons name="chevron-down" size={22} color="#fff" />
        </View>

        <View style={styles.signatureCoffeeSection}>
          <Image source={require("../../assets/coffee/sig-latte.png")} style={styles.coffeImage} />
          <View style={styles.sigCoffeeDesc}>
            <Text style={styles.sigCoffeeTittle}>
              Try Our New Signature Latte
            </Text>
            <Text style={styles.sigCoffeeText}>
              Made by combining two shots of espresso
               with approximately 6 ounces of steamed milk, topped with a
                thin layer of microfoam. The espresso is brewed first, followed by steaming the
               milk to a creamy texture and pouring it over
                the espresso.
            </Text>
          </View>
        </View>

        <View style ={styles.drinkTypesBtn}>
          <TouchableOpacity style={styles.drinksButtonHighlight}>
            <Text style={styles.drinkText}>Coffee </Text>
          </TouchableOpacity >
          <TouchableOpacity style={styles.drinksButton}>
            <Text style={styles.drinkText}>Cold Drinks </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.drinksButton}>
            <Text style={styles.drinkText}>Speciality Coffee </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.coffeeTypesSection}>
          {coffeeTypes.map(coffee => (
            <View key={coffee.id} style={styles.coffeeTypeCard}>

              {/* Like icon */}
              <TouchableOpacity style={styles.likeIcon}>
                <Ionicons name="heart-outline" size={18} color="#fff" />
              </TouchableOpacity>

              <Image source={coffee.image} style={styles.coffeeImage} />

              <Text style={styles.coffeeName}>{coffee.type}</Text>
              <View style={styles.coffeeRatingSection}>
                <Ionicons name="star" size={18} color="#fff" style={{marginRight: 4, marginTop: 3}} /> 
              <Text style={styles.coffeeRating}>{coffee.rating}</Text>
              </View>
              

              <View style={styles.cardFooter}>
                <Text style={styles.coffeePrice}>{coffee.price}</Text>

                {/* Add to cart */}
                <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('CoffeeDetails')}>
                  <Ionicons name="add" size={18} color="#fff" />
                </TouchableOpacity>
              </View>

            </View>
          ))}
        </View>
       </ScrollView>
      </BlurView>
      
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#0b0b0f"
  },
  glassContainer: {
    flex: 1,
    backgroundColor: "rgba(20,20,30,0.45)",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    marginTop:30,
    marginHorizontal:20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "center",justifyContent: 'space-between',
    backgroundColor: "#9999996e",
    borderRadius: 24
  },
  locationText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: 'Axiforma-Black',
  },
  signatureCoffeeSection: {
    backgroundColor: "#873b9a",
    marginTop: 30,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 18,
    flexDirection: "row"
  },
  coffeImage: {
  width: "33%",
  height: 250,
  resizeMode: "contain",

  },
  sigCoffeeDesc: {
    marginRight: 10,
    fontFamily: 'Axiforma-Medium',
  },
  sigCoffeeTittle: {
    color: "#fff",
    fontSize: 14,
    fontFamily: 'Axiforma-Black',
    paddingTop: 50,
    paddingRight: 40,
    paddingHorizontal: 10,
  },
  sigCoffeeText: {
    color: "#fff", 
    fontSize: 15, 
    fontFamily: 'Axiforma-Regular', 
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginRight: 90,
    lineHeight: 20
    //textAlign: "justify" 
  },
  drinkTypesBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 20
  },
  drinksButton: {
    //backgroundColor: "#706e6e8f",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.19)",
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 16
  },
  drinksButtonHighlight: {
    backgroundColor: "#873b9a",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal:24
  },

  drinkText: {
    color: "#fff",
    fontSize: 13,
    fontFamily: 'Axiforma-Regular',
    textAlign: "center",
  },

  coffeeTypesSection: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  paddingHorizontal: 20,
  paddingTop: 10,
},

coffeeTypeCard: {
  width: "48%",
  backgroundColor: "#e6e6e619", // light gray
  borderRadius: 18,
  padding: 14,
  marginBottom: 16,
  position: "relative",
},

likeIcon: {
  position: "absolute",
  top: 10,
  right: 10,
  //backgroundColor: "#fff",
  width: 30,
  height: 30,
  borderRadius: 10,
  justifyContent: "center",
  alignItems: "center",
  //elevation: 3,
},

coffeeImage: {
  width: "100%",
  height: 100,
  resizeMode: "contain",
  marginTop: 15,
},

coffeeName: {
  fontSize: 13,
  fontFamily: 'Axiforma-Medium',
  color: "#fff",
  marginTop: 8,
},
  coffeeRatingSection: {
    flexDirection: "row",
  },
coffeeRating: {
  fontSize: 12,
  color: "#999",
  marginTop: 6,
},

cardFooter: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: 10,
},

coffeePrice: {
  fontSize: 15,
  fontFamily: 'Axiforma-Medium',
  color: "yellow",
},

addBtn: {
  backgroundColor: "#873b9a",
  width: 28,
  height: 28,
  borderRadius: 10,
  justifyContent: "center",
  alignItems: "center",
},



})

export default Home