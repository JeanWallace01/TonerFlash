import {StyleSheet } from 'react-native'

const stylesAddToner =  StyleSheet.create({

   
    ContainerHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        width: '85%',
        justifyContent:'space-around'
    },

    Image: {
    justifyContent: 'flex-start',
    marginTop: 50,
    width: 80,
    height: 80,
    borderRadius: 500,
    marginBottom: 10
  },


  ImageIlustration: {
    justifyContent: 'flex-start',
    marginTop: 60,
    width: 100,
    height: 100,
    borderRadius: 500,
    marginBottom: 50
  },

  ButtonSelectionNew: {
    color: 'white',
    padding: 20,
    backgroundColor: '#FF0000',
    borderRadius:600
  },

   TextButton: {
    textAlign: 'center',
    color: 'white',
    fontSize: 20,
    fontWeight: 'semibold'
  },

  TextWelcome: {
    
    marginTop: 45,
    fontSize: 40,
    fontWeight: 'semibold',
    fontFamily: 'Kdam-Thmor-Pro'
  },

  ButtonSelection: {
    width: '100%',
    textAlign: 'center',
    color: 'white',
    fontSize: 18,
    padding: 20,
    backgroundColor: '#FF0000',
    borderRadius:600
  },

  CenterInput: {
    marginTop: 80,
    width: 300,
    justifyContent: 'center',
    alignItems:'center'
  },


  ButtonSubmit: {
    textAlign: 'center',
    color: 'white',
    fontSize: 18,
    padding: 20,
    backgroundColor: '#000000ff',
    borderRadius:600
  },

  safeContainer: {
    flex: 1, // Faz a área segura ocupar a tela toda
    backgroundColor: '#fff', // Cor de fundo da tela
  },

  scrollContainer: {
    alignItems: 'center', // Centraliza o conteúdo da rolagem
    paddingBottom: 50, // Dá um respiro no final da tela
  },


  



  SpaceInput: {
    marginBottom: 50
  }

})

export default stylesAddToner;