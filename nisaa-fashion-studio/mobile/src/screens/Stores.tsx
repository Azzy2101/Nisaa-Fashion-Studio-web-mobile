import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';

const branches = [
  { name:'Phoenix', wa:'27610361880' },
  { name:'Chatsworth', wa:'27623973412' },
  { name:'Stamford Hill', wa:'27743163215' },
  { name:'Umhlanga', wa:'27746967786' },
];

export default function Stores(){
  return (
    <ScrollView contentContainerStyle={{ padding:16, gap:12 }}>
      <Text style={{ fontSize:18, fontWeight:'700' }}>Stores</Text>
      {branches.map(b=>(
        <View key={b.name} style={{ padding:12, borderRadius:12, backgroundColor:'#fff', elevation:2 }}>
          <Text style={{ fontWeight:'600' }}>{b.name}</Text>
          <TouchableOpacity onPress={()=>Linking.openURL(`https://wa.me/${b.wa}`)}>
            <Text style={{ color:'#106B4F', marginTop:6 }}>WhatsApp</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  )
}
