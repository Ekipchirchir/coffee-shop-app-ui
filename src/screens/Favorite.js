import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { BlurView } from 'expo-blur'

function Favorite() {
  return (
      <SafeAreaView style={{ flex: 1}}>
        <View style={styles.background} />

        <BlurView intensity={100} tint='dark' style={styles.glassContainer}>

        </BlurView>
      </SafeAreaView>
    )
  }

const styles =StyleSheet.create({
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#0b0b0f"
  },
  glassContainer: {
    flex: 1,
    backgroundColor: "rgba(20,20,30,0.45)",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  }
})

export default Favorite