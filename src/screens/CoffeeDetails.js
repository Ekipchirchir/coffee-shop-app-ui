import { BlurView } from 'expo-blur'
import React from 'react'
import { StyleSheet, TouchableOpacity, Text, View, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';

function CoffeeDetails({navigation}) {
  return (
    <SafeAreaView style={{ flex: 1}}>
        <View style ={styles.background}/>
        <BlurView intensity={100} tint='dark' style={styles.glassContainer}>
        <View style={styles.header}>
          
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={22} color="#fff" />
          </TouchableOpacity>

          
          <Text style={styles.pageTitle}>Cappuccino</Text>

          
          <View style={styles.rightActions}>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="share-outline" size={22} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="heart-outline" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.coffeImageSection}>
          <Image source={require("../../assets/coffee/mocha.png")} style={styles.coffeImage} />
        </View>

        <View style={styles.coffeeDetails}>
          <View style={styles.nameAndPrice}>
            <Text style={styles.coffeeName}>Cappuccino</Text>
            <Text style={styles.coffePrices}>$2/$3/$5</Text>
          </View>
          <View style={styles.coffeeRating}>
            <Ionicons name="star" size={18} color="#fff" />
            <Text style={styles.ratingText}>4.8(98)</Text>
          </View>
        </View>

        <View style ={styles.sizeSelectorBtn}>
          <TouchableOpacity style={styles.sizeBtn}>
            <Text style={styles.btnText}>Small</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sizeBtnHighlight}>
            <Text style={styles.btnText}>Medium</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sizeBtn}>
            <Text style={styles.btnText}>Large</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.coffeeDescriptionSection}>
          <Text style={styles.coffeeDescription}>Our famous Hot Cappuccino coffee is made from high-quality 
            Arabica beans and is freshly ground and brewed continually throughout the day.
          </Text>
        </View>

        <View style={styles.orderSpefics}>
          <TouchableOpacity style={styles.orderMilkType}>
            <View style={styles.orderMilkTypetext}>
            <Text style={styles.orderMilkTypeTitle}>Dairy</Text>
            <Text style={styles.orderMilkSubTitle}>Coconut Milk</Text>
            </View>
            <Ionicons name="chevron-down" size={18} color="#fff" />

          </TouchableOpacity>
            <TouchableOpacity style={styles.orderCaramelType}>
            <View style={styles.orderCaramelTypetext}>
            <Text style={styles.orderCaramelTypeTitle}>Sweetner</Text>
            <Text style={styles.orderCaramelSubTitle}>Salt Caramel</Text>
            </View>
            <Ionicons name="chevron-down" size={18} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.orderConfirmation}>
          <TouchableOpacity style={styles.quatitySelector}>
            <Text style={styles.quatity}>+ 2 -</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.amountBtn}>
            <Text style={styles.totalAmount}> 6.00$ </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.addCart}>
            <FontAwesome name='opencart' size={18} color={"#fff"} /> 
            <Text style={styles.addCartText}>
              Add to Cart
            </Text>
          </TouchableOpacity>
        </View>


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
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
},

iconBtn: {
  width: 40,
  height: 40,
  borderRadius: 24,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "rgba(255,255,255,0.08)",
},

pageTitle: {
  position: "relative",
  paddingLeft: 30,
  alignSelf: "center",
  fontSize: 21,
  fontWeight: "600",
  color: "#fff",
},

rightActions: {
  flexDirection: "row",
  gap: 20,
  alignItems: "center",
},
coffeImageSection: {
  backgroundColor: "#99999921",
  borderRadius: 20,
  marginTop: 20,
  padding: 20,
  marginHorizontal: 18,
},
coffeImage: {
  width: "100%",
  height: 300,
  resizeMode: "contain",
},
coffeeDetails: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingHorizontal: 20,
  marginTop: 20,
},
nameAndPrice: {
  flexDirection: "column",
},
coffeeName: {
  color: "#fff",
  fontSize: 20,
  fontWeight: "600",
  paddingTop: 10
},
coffePrices: {
  color: "#ffffffc3",
  fontSize: 14,
  fontWeight: "500",
  paddingTop: 10
},
coffeeRating: {
  flexDirection: "row",
  alignItems: "center",
  paddingRight: 5
},
ratingText: {
  color: "#fff",
  fontSize: 14,
  fontWeight: "500",
  marginLeft: 5,
},
sizeSelectorBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sizeBtnHighlight: {
    backgroundColor: "#873b9a",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal:40
},
sizeBtn: {
    //backgroundColor: "#873b9a",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.23)",
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal:40
},
btnText: {
  color: "#ffffff",
  fontSize: 13,
  fontWeight: "800",
  textAlign: "center",
},
coffeeDescriptionSection: {
  paddingHorizontal: 20,
  paddingVertical: 10,
},
coffeeDescription: {
  color: "#fff",
  fontSize: 15,
  lineHeight: 20,
  textAlign: "justify",
  spaceBetween: 10,
  fontWeight: "500",
},
orderSpefics: {
  flexDirection: "row",
  justifyContent: "space-between",
  paddingHorizontal: 20,
  marginTop: 20,
},

orderMilkType: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  width: "48%",
  padding: 14,
  borderRadius: 33,
  borderWidth:1,
  borderColor: "rgba(255, 255, 255, 0.16)",
  //backgroundColor: "rgba(255,255,255,0.08)",
},

orderCaramelType: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  width: "48%",
  padding: 14,
  borderRadius: 33,
  borderWidth:1,
  borderColor: "rgba(255, 255, 255, 0.16)",
  //backgroundColor: "rgba(255,255,255,0.08)",
},

orderMilkTypetext: {
  gap: 2,
},

orderCaramelTypetext: {
  gap: 2,
},

orderMilkTypeTitle: {
  fontSize: 12,
  color: "rgba(255, 255, 255, 0.64)",
  fontWeight: "600",
},

orderCaramelTypeTitle: {
  fontSize: 12,
  color: "rgba(255,255,255,0.6)",
  fontWeight: "600",
},

orderMilkSubTitle: {
  fontSize: 14,
  color: "#fff",
  fontWeight: "700",
},

orderCaramelSubTitle: {
  fontSize: 14,
  color: "#fff",
  fontWeight: "700",
},
orderConfirmation: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingHorizontal: 20,
  paddingVertical: 35,
},
quatitySelector: {
  //backgroundColor: "#873b9a",
  paddingHorizontal: 35, 
  paddingVertical: 10,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: "rgba(255, 255, 255, 0.16)",
  justifyContent: "center",
  alignItems: "center",
},
amountBtn: {
  //backgroundColor: "#873b9a",
  paddingHorizontal: 35, 
  paddingVertical: 10,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: "rgba(255, 255, 255, 0.16)",
  justifyContent: "center",
  alignItems: "center",
},
addCart: {
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#873b9a",
  paddingHorizontal: 35, 
  paddingVertical: 10,
  borderRadius: 20,
  justifyContent: "center",
  alignItems: "center",
},
addCartText: {
  color: "#fff",
  fontSize: 14,
  fontWeight: "600",
  marginLeft: 10,
},
totalAmount: {
  color: "#fff",
  fontSize: 14,
  fontWeight: "600", 
},
  quatity: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  }


})

export default CoffeeDetails