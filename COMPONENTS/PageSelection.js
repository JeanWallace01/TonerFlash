//Importações
import { Text, View, Image, TouchableOpacity, Alert, } from 'react-native';
import { FontAwesome } from '@expo/vector-icons'; 
import * as Linking from 'expo-linking';
import stylesWelcome from '../Css/CssWelcome';


//Fazer Lógica aqui
const openUrl = async (url) => {
    // Verifica se o link pode ser aberto
    const supported = await Linking.canOpenURL(url);
    if (supported) {
        // Se puder, abre o link
        await Linking.openURL(url);
    } else {
        // Se não, mostra um alerta de erro
        Alert.alert(`Não foi possível abrir este link: ${url}`);
    }
};


export function PageSelection ({navigation}) {

   
    return(

<>     
   {/*Seleção de opçes do sistema */}
    <View style={stylesWelcome.container}>
        <Image style={stylesWelcome.Image} source={require('../assets/ZONASUL-ICONE.png')}/>
        
        <Text style={stylesWelcome.TextWelcome}>Bem vindo ao TonerFlash</Text>
        <Text style={stylesWelcome.TextSelectionButton}>Selecione uma opção</Text>

      <TouchableOpacity style={[stylesWelcome.ButtonSelection, stylesWelcome.SpaceButton]} onPress={() => navigation.navigate('AddToner')}>
        <Text style={stylesWelcome.TextButton}>Cadastrar Toner</Text>
      </TouchableOpacity>
       
             
      <TouchableOpacity style={[stylesWelcome.ButtonSelection, stylesWelcome.SpaceButton]} onPress={() => navigation.navigate('ViewData')}>
        <Text style={stylesWelcome.TextButton}>Atualizar Toner</Text>
      </TouchableOpacity>


      <TouchableOpacity style={[stylesWelcome.ButtonSelection, stylesWelcome.SpaceButton]} onPress={() => navigation.navigate('ViewData')}>
        <Text style={stylesWelcome.TextButton}>Visualizar Toners Cadastrados</Text>
      </TouchableOpacity>


        {/*Redes sociais*/}
        <Text style={stylesWelcome.TextRedeSocial}>Redes Sociais</Text>        
        <View style={stylesWelcome.ContainerSocial}>

                {/*Icones clicáveis */}
                <TouchableOpacity onPress={() => openUrl('https://www.youtube.com/@SuperZonaSulVideos')}>
                    <FontAwesome name="youtube-play" size={30} color="#ff0000ff"  />
                </TouchableOpacity>


                <TouchableOpacity onPress={() => openUrl('https://www.zonasul.com.br/')}>
                
                    <FontAwesome name="globe" size={30} color="#ff0000ff"  />
                </TouchableOpacity>


                <TouchableOpacity onPress={() => openUrl('https://www.linkedin.com/company/zonasul/posts/?feedView=all')}>
                   
                    <FontAwesome name="linkedin-square" size={30} color="#ff0000ff"  />
                </TouchableOpacity>
        </View>
        

    </View> 

    

 </>
    );
}