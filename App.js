/*AULA002 - COMPONENTE VIEW
  AUTOR: JORGE LUCAS
  DATA: 26/02/2026
*/
// importar a biblioteca geral do React
import React from 'react';
// importar os componentes NECESSÁRIOS
import { View, Text } from 'react-native';

function App() {
  return (
      //Aqui vai o conteudo a ser apresentado na tela do dispositivo
    <View style={{ backgroundColor: '#07045b', height: '100%',width: 300}}>
      <View style={{ backgroundColor: '#ff9d1c',height: '20%',width: '100%'}}>
        <Text>COMPONENTE VIEW 1</Text>
        <Text>Jorge Lucas</Text>
        <Text>Data: 26/02/2026</Text>
      </View>
      <View style={{ backgroundColor: '#fff700',height: '70%',width: 100}}>
        <Text>COMPONENTE VIEW 2</Text>
        <Text>Jorge Lucas</Text>
        <Text>Data: 26/02/2026</Text>
      </View>
      <View style={{ backgroundColor: '#ff0000',height: '10%',width: 200}}>
        <Text>COMPONENTE VIEW 3</Text>
        <Text>Jorge Lucas</Text>
        <Text>Data: 26/02/2026</Text>
      </View>
    </View>
  );
}
export default App;