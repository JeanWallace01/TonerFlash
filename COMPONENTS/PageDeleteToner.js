//Importações
import { Text, View, Image, TextInput, TouchableOpacity, Alert} from 'react-native';
import stylesDeleteToner from '../Css/CssDeleteToner';

import { useState } from 'react';

export function PageDeleteToner()  {

    //Criando o estado para deletar o toner
    const [deleteModeloToner, setdeleteModeloTonerModeloToner] = useState('');
    

    return(
       <> 
        <View style={stylesDeleteToner.ContainerHeader}>
            <Image style={stylesDeleteToner.Image} source={require('../assets/ZONASUL-ICONE.png')}/>
            <Text style={stylesDeleteToner.TextWelcome}>TonerFlash</Text>
        </View>

      {/*Input para selecionar qual toner deseja remover*/}
       <View style={stylesDeleteToner.spaceTop}>
            <TextInput style={[stylesDeleteToner.ButtonSelection, stylesDeleteToner.SpaceInput]} placeholderTextColor={'white'} placeholder='Informe qual toner deseja remover' value={deleteModeloToner} onChangeText={setdeleteModeloTonerModeloToner}/>

           

            {/*Botão para deletar o Toner*/}
           <TouchableOpacity style={[stylesDeleteToner.ButtonSubmit]} onPress={() => Alert.alert('Toner Removido')}>
                <Text style={[stylesDeleteToner.TextButton, stylesDeleteToner.BackGroundButton]}>Remover Toner</Text>
           </TouchableOpacity>
       </View>
       </> 
    )
}