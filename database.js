import * as SQLite from 'expo-sqlite';

//Abrindo o banco de dados
const db = SQLite.openDatabaseSync('tonerflash.db');


export const startDatabase = async () => {
  
  //Criando o banco de dados com a tabela Toners
  try {
    await db.execAsync(
      `CREATE TABLE IF NOT EXISTS toners (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        modelo TEXT NOT NULL, 
        impressora TEXT, 
        responsavel TEXT,  
        quantidade INTEGER NOT NULL
      );`
    );
  } catch (error) {
    console.error("Erro ao inicializar o banco de dados:", error);
    throw error;
  }
};

// --- CRUD: CREATE ---
export const addToner = async (modelo, impressora, responsavel, quantidade) => {
  try {
    const result = await db.runAsync(
      'INSERT INTO toners (modelo, impressora, responsavel, quantidade) VALUES (?, ?, ?, ?);',
      [modelo, impressora, responsavel, parseInt(quantidade)]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error("Erro ao adicionar toner:", error);
    throw error;
  }
};

// --- CRUD: READ (Todos) ---
export const getToners = async () => {
  try {
    const allData = await db.getAllAsync('SELECT * FROM toners;');
    return allData;
  } catch (error) {
    console.error("Erro ao buscar toners:", error);
    throw error;
  }
};

//Read - pegando o resgistro dos toner pelo ID
export const getTonerById = async (id) => {
  try {
    
    //Usando o getFirtAsync para retornar um único registro
    const toner = await db.getFirstAsync('SELECT * FROM toners WHERE id = ?;', [id]);
    return toner;
  } catch (error) {
    console.error("Erro ao buscar toner por ID:", error);
    throw error;
  }
};

//Update
export const updateToner = async (id, modelo, impressora, responsavel, quantidade) => {
  try {

    //Usando o runAsync para executar a tualização
    const result = await db.runAsync(
      'UPDATE toners SET modelo = ?, impressora = ?, responsavel = ?, quantidade = ? WHERE id = ?;',
      [modelo, impressora, responsavel, parseInt(quantidade), id]
    );
    return result.changes; 
  } catch (error) {
    console.error("Erro ao atualizar toner:", error);
    throw error;
  }
};

//Delete
export const deleteToner = async (id) => {
  try {
    const result = await db.runAsync('DELETE FROM toners WHERE id = ?;', [id]);
    return result.changes;
  } catch (error) {
    console.error("Erro ao deletar toner:", error);
    throw error;
  }
}