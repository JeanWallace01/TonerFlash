import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, Alert, TouchableOpacity } from 'react-native';
import { getTonerById, updateToner } from '../database';
import stylesUpdateToner from '../Css/CssUpdateToner';

// A tela recebe 'route' e 'navigation' da biblioteca de navegação
export function PageUpdateToner({ route, navigation }) {
    
    // 1. Pegamos o ID do toner que foi passado como parâmetro da tela de lista
    const { tonerId } = route.params;

    // Estados para cada campo do formulário
    const [modelo, setModelo] = useState('');
    const [impressora, setImpressora] = useState('');
    const [responsavel, setResponsavel] = useState('');
    const [quantidade, setQuantidade] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    //Usando o useEffect para buscar os dados
    useEffect(() => {
        if (!tonerId) {
            Alert.alert("Erro", "Nenhum ID de toner foi fornecido.");
            navigation.goBack();
            return;
        }
        
        //Carregando dados do Toner selecionado
        const carregarDadosDoToner = async () => {
            
            //Realizando a tratativa de erro
            try {
                const tonerData = await getTonerById(tonerId);
                if (tonerData) {
                    // 3. Preenche os campos com os dados do banco
                    setModelo(tonerData.modelo);
                    setImpressora(tonerData.impressora || '');
                    setResponsavel(tonerData.responsavel || '');
                    setQuantidade(tonerData.quantidade.toString());
                } else {
                    Alert.alert("Erro", "Toner não encontrado.");
                    navigation.goBack();
                }
            } catch (error) {
                Alert.alert("Erro", "Não foi possível carregar os dados para edição.");
            } finally {
                setIsLoading(false);
            }
        };

        carregarDadosDoToner();
    }, [tonerId]); //Monitorando TonerId


    //Função para salvar as alterações
    const handleAtualizar = async () => {
        try {
            await updateToner(tonerId, modelo, impressora, responsavel, quantidade);
            Alert.alert("Sucesso!", "Os dados do toner foram atualizados.");
            navigation.goBack(); // Volta para a tela de lista após salvar
        } catch (error) {
            Alert.alert("Erro", "Não foi possível salvar as alterações.");
        }
    };


    //Uma mensagem de Loading enquanto os dados são buscados
    if (isLoading) {
        return <Text>Carregando dados do toner...</Text>;
    }

    
    return (

        //Formulário para atualizar os dados do toner
        <SafeAreaView style={stylesUpdateToner.container}>
            <View style={stylesUpdateToner.formContainer}>
                <Text style={stylesUpdateToner.label}>Modelo:</Text>
                <TextInput style={stylesUpdateToner.input} value={modelo} onChangeText={setModelo} />

                <Text style={stylesUpdateToner.label}>Impressora Responsável:</Text>
                <TextInput style={stylesUpdateToner.input} value={impressora} onChangeText={setImpressora} />

                <Text style={stylesUpdateToner.label}>Nome do Responsável:</Text>
                <TextInput style={stylesUpdateToner.input} value={responsavel} onChangeText={setResponsavel} />

                <Text style={stylesUpdateToner.label}>Quantidade:</Text>
                <TextInput style={stylesUpdateToner.input} value={quantidade} onChangeText={setQuantidade} keyboardType="numeric" />

                <View style={stylesUpdateToner.ButtonUptadeToner}>
                   

                    <TouchableOpacity onPress={handleAtualizar}>
                        <Text style={[stylesUpdateToner.TextButton, stylesUpdateToner.BackGroundButton]}>Salvar Alterações</Text>
                    </TouchableOpacity>

                </View>
            </View>
        </SafeAreaView>
    );
}