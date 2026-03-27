import React from 'react';
import { View, StyleSheet } from 'react-native';
import Contato from './componentes/Contatos';

export default function App() {
  return (
    <View style={styles.container}>
      <Contato nome="João" telefone="99999-1111" idade={25} cidade='Londrina'/>
      <Contato nome="Maria" telefone="99999-2222" idade={30} cidade='Ourinhos'/>
      <Contato nome="Pedro" telefone="99999-3333" idade={28} cidade='Vitoria'/>
      <Contato nome="Késsya" telefone="99843-4343" idade={25} cidade='Tupã'/>
      <Contato nome="Leonardo" telefone="99615-2603" idade={28} cidade='Tupã'/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#585858'
  }
});
