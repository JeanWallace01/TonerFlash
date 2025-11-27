import {StyleSheet } from 'react-native'
import { Button } from 'react-native-web';

const stylesUpdateToner =  StyleSheet.create({

   ContainerHeader: {
        marginTop: '50',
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


  

  ButtonSelection: {
    marginTop: 20,
    color: 'white',
    width: '50%',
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

  ButtonUptadeToner: {
    backgroundColor: '#FF0000',
    marginTop: 20,
    padding: 10,
    borderRadius: 10
  },

  ButtonSubmit: {
    justifyContent: 'center',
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
  
   container: { flex: 1, backgroundColor: '#f0f0f0' },
    
   formContainer: { padding: 20 },
    
    label: { fontSize: 16, fontWeight: 'bold', marginBottom: 5, marginTop: 10 },
    
    input: {
        height: 50,
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingHorizontal: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#ccc',
    },



  SpaceInput: {
    marginBottom: 50
  }

    
})

export default  stylesUpdateToner;