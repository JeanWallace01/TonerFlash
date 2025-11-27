//Importações
import React, { useState, useEffect } from 'react';
import { 
    Text, 
    View, 
    FlatList, 
    Alert, 
    ActivityIndicator, 
    SafeAreaView, 
    TouchableOpacity, // 1. Verifique se TouchableOpacity está importado

} from 'react-native';
import { getToners, deleteToner } from '../database';
import { FontAwesome } from '@expo/vector-icons';
import stylesVisualizatingToner from '../Css/CssVisualizatingToner';


export function PageVisualizatingToner({ navigation }) {

    //Criando o estado para armazenar os toners
    const [toners, setToners] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    //Função para que todos os toners sejam carregados de forma correta
    const carregarDados = async () => {
        try {
            setIsLoading(true);
            const dados = await getToners();
            setToners(dados);
        } catch (error) {
            Alert.alert("Erro", "Não foi possível carregar os dados.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            carregarDados();
        });
        return unsubscribe;
    }, [navigation]);

    // Função para deletar o toner pelo ID
    const handleDeletar = (id, modelo) => {
        
        //Fazendo a confirmação antes de deletar
        Alert.alert("Confirmar Exclusão", `Deseja remover o toner "${modelo}"?`, [
            { text: "Cancelar", style: "cancel" },
            { 
                text: "Sim, Remover", 
                onPress: async () => {

                    //Realizando a tratativa de erro
                    try {
                        await deleteToner(id);
                        Alert.alert("Sucesso!", `Toner removido.`);
                        carregarDados();
                    } catch (error) {
                        Alert.alert("Erro", "Não foi possível remover.");
                    }
                },
                style: "destructive"
            }
        ]);
    };

    //Carregando indicador de atividade para o loading
    if (isLoading) {
        return <ActivityIndicator size="large" color="#000" style={{ flex: 1 }} />;
    }

    return (
        <SafeAreaView style={stylesVisualizatingToner.container}>
            <FlatList
                data={toners}
                keyExtractor={item => item.id.toString()}
                ListEmptyComponent={<Text style={stylesVisualizatingToner.emptyText}>Nenhum toner cadastrado.</Text>}
    
                renderItem={({ item }) => (
                    //Envolvendo o item inteiro com um TouchableOpacity
                    <TouchableOpacity 
                        style={stylesVisualizatingToner.itemContainer}

                        //O onPress navega para a tela de Update e envia o ID
                        onPress={() => navigation.navigate('UpdateToner', { tonerId: item.id })}
                    >
                        <View style={stylesVisualizatingToner.itemTextContainer}>
                            <Text style={stylesVisualizatingToner.itemModelo}>{item.modelo}</Text>
                            <Text style={stylesVisualizatingToner.itemDetalhes}>Responsável: {item.responsavel || 'N/A'}</Text>
                        </View>
                        
                        
                        <View style={stylesVisualizatingToner.itemActionContainer}>
                            <Text style={stylesVisualizatingToner.itemQuantidade}>Qtd: {item.quantidade}</Text>
                            {/* O botão de deletar continua funcionando de forma independente */}
                            <TouchableOpacity onPress={() => handleDeletar(item.id, item.modelo)} style={stylesVisualizatingToner.deleteButton}>
                                <FontAwesome name="trash" size={24} color="#e74c3c" />
                            </TouchableOpacity>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
}
