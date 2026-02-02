import React from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from "@expo/vector-icons"
import { BlurView } from 'expo-blur'

const coffeeTypes = [
  { id: "1", type: "Americano", rating: "4.5 (67)", price: "$2", image: require("../../assets/coffee/americano.png")},
  { id: "2", type: "Cappuccino", rating: "4.8 (98)", price: "$3", image: require("../../assets/coffee/mocha.png")},
  { id: "3", type: "Expresso", rating: "4.5 (67)", price: "$4", image: require("../../assets/coffee/expresso.png")},
  { id: "4", type: "Mocha", rating: "4.6 (77)", price: "$5", image: require("../../assets/coffee/cappuccino.png")},
  { id: "5", type: "Classic Latte", rating: "4.6 (77)", price: "$8", image: require("../../assets/coffee/latte.png")},  
  { id: "6", type: "Machiatto", rating: "4.6 (77)", price: "$2.5", image: require("../../assets/coffee/machiatto.png")},

]

function Menu({navigation}) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      
      <View style={styles.background} />

      
      <BlurView intensity={100} tint="dark" style={styles.glassContainer}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.pageTitle}>Menu</Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="search-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style ={styles.typeSelector}>
          <TouchableOpacity style={styles.drinksBtn}>
            <Text style={styles.btnText}>Drinks</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.foodBtn}>
            <Text style={styles.btnText}>Food</Text>
          </TouchableOpacity>
        </View>
        <View style ={styles.drinkTypesBtn}>
          <TouchableOpacity style={styles.drinksButtonHighlight}>
            <Text style={styles.drinkText}>Coffee </Text>
          </TouchableOpacity >
          <TouchableOpacity style={styles.drinksButton}>
            <Text style={styles.drinkText}>Tea </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.drinksButton}>
            <Text style={styles.drinkText}>Soft Drinks </Text>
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
              <Text style={styles.coffeeRating}>{coffee.rating}</Text>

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

      </BlurView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0b0b0f', 
        
  },

  glassContainer: {
    flex: 1,
    backgroundColor: 'rgba(20,20,30,0.45)', 
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    //borderWidth: 1,
    //borderColor: 'rgba(255,255,255,0.08)',
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  pageTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },

  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  typeSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: "center",
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  drinksBtn: {
    backgroundColor: "#873b9a",
    borderRadius: 14,
    paddingHorizontal: 80,
    paddingVertical: 12,
  },
  foodBtn: {
    backgroundColor: "#444",
    borderRadius: 14,
    paddingHorizontal: 80,
    paddingVertical: 12,
  },
  btnText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  drinkTypesBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  drinksButton: {
    //backgroundColor: "#706e6e8f",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.19)",
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal:35
  },
  drinksButtonHighlight: {
    backgroundColor: "#873b9a",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal:34
  },

  drinkText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "800",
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
 // backgroundColor: "#fff",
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
  fontSize: 14,
  fontWeight: "700",
  color: "#fff",
  marginTop: 8,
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
  fontWeight: "800",
  color: "yellow",
},

addBtn: {
  backgroundColor: "#873b9a",
  width: 28,
  height: 28,
  borderRadius: 20,
  justifyContent: "center",
  alignItems: "center",
},



})


export default Menu

