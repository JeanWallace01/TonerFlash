
import { PageSelection } from './Components/PageSelection';
import { PageAddToner } from './Components/PageAddToner';
import { PageUpdateToner } from './Components/PageUpdateToner';
import { PageDeleteToner } from './Components/PageDeleteToner';
import { PageVisualizatingToner } from './Components/PageVisualizatingToner';
import { useFonts } from 'expo-font';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

export default function App() {

  //Carregando fonts
  const [fontsLoaded] = useFonts({
    'Kdam-Thmor-Pro': require('./assets/Fonts/KdamThmorPro-Regular.ttf')
  })

  //Criando o gerenciador de telas
  const Stack = createNativeStackNavigator()


  //O app só será renderizado depois que a fonte carregar
  if (!fontsLoaded) {
    return null; // ou <ActivityIndicator />
  }

  return (

    
    // NavigationContainer - É responsável pelo todo envolvimento da navegação
    <NavigationContainer>


      {/*Definindo as telas*/}
      <Stack.Navigator initialRouteName="Seleção">
        

        {/*Rotas de telas do aplicativo*/}
        <Stack.Screen 
          name="Seleção" //Seria o nome da rota para a tela inicial
          component={PageSelection} //Seleção da página
          options={{title: 'Menu Principal'}}
        />

        <Stack.Screen 
          name="AddToner"
          component={PageAddToner}
          options={{title: 'Adicionar novo Toner'}}
        
        />

        <Stack.Screen 
          name='UpdateToner'
          component={PageUpdateToner}
          options={{title: 'Atualizar Toner'}}

        />

       

        <Stack.Screen 
          name='ViewData'
          component={PageVisualizatingToner}
          options={{title: 'Visualizar Toners'}}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
