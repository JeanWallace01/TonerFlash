import {StyleSheet } from 'react-native'

const stylesVisualizatingToner =  StyleSheet.create({

   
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

  container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemContainer: {
        backgroundColor: '#fff',
        padding: 20,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    itemModelo: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    itemDetalhes: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
    },
    itemQuantidade: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#007BFF',
        position: 'absolute',
        right: 20,
        top: 20,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#888',
    },

  SpaceInput: {
    marginBottom: 50
  },

  container: { flex: 1, backgroundColor: '#f0f0f0' },
    itemContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 15, marginVertical: 8, marginHorizontal: 16, borderRadius: 10, elevation: 3 },
    itemTextContainer: { flex: 1, marginRight: 10 },
    itemModelo: { fontSize: 18, fontWeight: 'bold' },
    itemDetalhes: { fontSize: 14, color: '#666' },
    itemActionContainer: { alignItems: 'center' },
    itemQuantidade: { fontSize: 16, fontWeight: 'bold', color: '#007BFF', marginBottom: 10 },
    deleteButton: { padding: 5 },
    emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#888' }

})

export default  stylesVisualizatingToner;