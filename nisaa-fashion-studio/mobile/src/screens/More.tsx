import React from 'react';
import { View, Text, Linking, TouchableOpacity } from 'react-native';

export default function More(){
  return (
    <View style={{ flex:1, padding:16, gap:12 }}>
      <Text style={{ fontSize:18, fontWeight:'700' }}>More</Text>
      <TouchableOpacity onPress={()=>Linking.openURL('mailto:hello@nisaa.co.za')}>
        <Text>Contact Support</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>Linking.openURL('https://www.instagram.com/nisaa_dbn/?hl=en')}>
        <Text>Instagram</Text>
      </TouchableOpacity>
    </View>
  )
}
