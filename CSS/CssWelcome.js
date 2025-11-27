import {StyleSheet } from 'react-native'

const stylesWelcome = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  ContainerSocial: {
    flex:1,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    width: '60%'
    
  }, 

  Image: {
    marginTop: 50,
    width: 100,
    height: 100,
    borderRadius: 500,
    marginBottom: 10
  },

  TextWelcome: {
    marginBottom: 10,
    fontSize: 30,
    fontWeight: 'semibold',
    fontFamily: 'Kdam-Thmor-Pro'
  },

  TextButton: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'semibold'
  },

 TextSelectionButton: {
  color: 'black',
  marginBottom: 40,
  fontSize:20,
  fontWeight: 'semibold'
 },


 TextRedeSocial: {
  fontSize: 20,
  fontWeight: 'bold'
 }, 


  Inputs: {
    backgroundColor: '#FF0000',
    borderRadius: 20
  },

  ButtonSelection: {
    color: 'white',
    padding: 20,
    backgroundColor: '#FF0000',
    borderRadius:600
  },



  SpaceButton: {
    marginBottom: 50
  }
  
});

export default stylesWelcome;