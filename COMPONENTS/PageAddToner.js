//Importações
import { 
    Text, 
    View, 
    Image, 
    TextInput, 
    TouchableOpacity, 
    Alert,
    ScrollView, SafeAreaView  
} from 'react-native';
import stylesAddToner from '../Css/CssAddToner';
import { startDatabase, addToner } from '../database';
import { useEffect, useState } from 'react';



export function PageAddToner() {
    
    //Manipulação dos estados
    const [modeloToner, setModeloToner] = useState('');
    const [impressoraResponsavel, setImpressoraResponsavel] = useState('')
    const [nomeResponsavel, setNomeResponsavel] = useState('')
    const [quantidadeCadastrada, setQuantidadeCadastrada] = useState('')


    //Manipulando o banco de dados com o UseEffect
    useEffect(() => {
        startDatabase()
        .catch(falha => console.log("Erro para inicializar", falha))
    },[])


    //Função para Salvar os dados
    const ButtonSaveToner = async () => {
         
        //Se os espaços do input for vazio, irá limpar os espços em branco
        if (!modeloToner.trim() || !quantidadeCadastrada.trim()) {
            Alert.alert("Atenção", "Os campos 'Modelo' e 'Quantidade' são obrigatórios.");
            return;
    }

    //Realizando tratativas de erro
    try {
        const idInserido = await addToner(modeloToner, impressoraResponsavel, nomeResponsavel, quantidadeCadastrada);
            Alert.alert("Sucesso!", `Toner "${modeloToner}" foi cadastrado com o ID: ${idInserido}`);

            // Limpa os campos do formulário após salvar
            setModeloToner('');
            setImpressoraResponsavel('');
            setNomeResponsavel('');
            setQuantidadeCadastrada('');
        
        
        } catch (error) {
            console.log(error);
            Alert.alert("Erro", "Não foi possível salvar o toner no banco de dados.");
        }
    }


    return (
        
        <SafeAreaView style={stylesAddToner.safeContainer}> 
            {/* Adicionei um ScrollView para garantir que o formulário não seja cortado em telas pequenas */}
            <ScrollView contentContainerStyle={stylesAddToner.scrollContainer}>
                <View style={stylesAddToner.ContainerHeader}>
                    <Image style={stylesAddToner.Image} source={require('../assets/ZONASUL-ICONE.png')}/>
                    <Text style={stylesAddToner.TextWelcome}>TonerFlash</Text>
                </View>

               
                {/*Formulário para adicionar o Toner*/}
                <View style={stylesAddToner.CenterInput}>
                    <TextInput style={[stylesAddToner.ButtonSelection, stylesAddToner.SpaceInput]} placeholderTextColor={'white'} placeholder='Modelo do Toner' value={modeloToner} onChangeText={setModeloToner}/>

                    <TextInput style={[stylesAddToner.ButtonSelection, stylesAddToner.SpaceInput]} placeholderTextColor={'white'} placeholder='Impressora Responsável' value={impressoraResponsavel} onChangeText={setImpressoraResponsavel}/>
                    
                    
                    <TextInput style={[stylesAddToner.ButtonSelection, stylesAddToner.SpaceInput]} placeholderTextColor={'white'} placeholder='Nome do Responsável' value={nomeResponsavel} onChangeText={setNomeResponsavel} />
                    
                  
                    <TextInput style={[stylesAddToner.ButtonSelection, stylesAddToner.SpaceInput]} placeholderTextColor={'white'} placeholder='Quantidade Cadastrada' value={quantidadeCadastrada} onChangeText={setQuantidadeCadastrada} keyboardType="numeric" />

                    <TouchableOpacity style={[stylesAddToner.ButtonSubmit]} onPress={ButtonSaveToner}>
                        <Text style={[stylesAddToner.TextButton, stylesAddToner.BackGroundButton]}>Cadastrar Toner</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView> 
    );
}