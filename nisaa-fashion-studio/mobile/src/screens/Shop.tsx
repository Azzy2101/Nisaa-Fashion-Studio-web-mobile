import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { products } from '../data';

export default function Shop(){
  return (
    <ScrollView contentContainerStyle={{ padding:16, gap:12 }}>
      <Text style={{ fontSize:18, fontWeight:'700' }}>Shop</Text>
      {products.map(p=>(
        <View key={p.id} style={{ padding:12, borderRadius:12, backgroundColor:'#fff', elevation:2 }}>
          <Text style={{ fontWeight:'600' }}>{p.title}</Text>
          <Text>R{p.price.toLocaleString()}</Text>
        </View>
      ))}
    </ScrollView>
  )
}
