import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';

export default function Home(){
  return (
    <ScrollView contentContainerStyle={{ padding:16, gap:16 }}>
      <View style={{ padding:20, borderRadius:16, backgroundColor:'#F5E6EA' }}>
        <Text style={{ fontSize:22, fontWeight:'700', color:'#8B1E3F' }}>Nisaa Fashion Studio</Text>
        <Text style={{ marginTop:8 }}>Lehengas • Sherwanis • Bridal • Festive</Text>
        <TouchableOpacity onPress={()=>Linking.openURL('https://www.instagram.com/nisaa_dbn/?hl=en')} style={{ marginTop:12, padding:12, borderRadius:12, backgroundColor:'#8B1E3F' }}>
          <Text style={{ color:'#fff', textAlign:'center' }}>View Instagram</Text>
        </TouchableOpacity>
      </View>
      <View style={{ padding:16, borderRadius:16, backgroundColor:'#fff', elevation:2 }}>
        <Text style={{ fontWeight:'600' }}>Promotion</Text>
        <Text>Bridal Sale • Pre-Diwali Offers</Text>
      </View>
    </ScrollView>
  )
}
