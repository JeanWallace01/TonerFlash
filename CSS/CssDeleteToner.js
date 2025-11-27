import {StyleSheet } from 'react-native'

const stylesDeleteToner =  StyleSheet.create({

   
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

  ButtonSelection: {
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
    textAlign: 'center',
    color: 'white',
    fontSize: 18,
    padding: 20,
    backgroundColor: '#FF0000',
    borderRadius:600
  },


  ButtonSubmit: {
    textAlign: 'center',
    color: 'white',
    fontSize: 18,
    padding: 20,
    backgroundColor: '#000000ff',
    borderRadius:600
  },

  spaceTop: { 
    padding: 30,
    marginTop: 50
  },
  



  SpaceInput: {
    marginBottom: 50
  }

})

export default  stylesDeleteToner;