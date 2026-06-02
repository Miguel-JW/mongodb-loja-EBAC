// ========================
// 1. CRIAR BANCO DE DADOS
// ========================
use loja

// ========================
// 2. CRIAR COLEÇÃO
// ========================
db.createCollection("produtos")

// ========================
// 3. INSERIR DOCUMENTOS
// ========================
db.produtos.insertMany([
  {
    nome: "Teclado Mecânico",
    categoria: "Periféricos",
    preco: 299.90,
    estoque: 15
  },
  {
    nome: "Mouse Gamer",
    categoria: "Periféricos",
    preco: 189.90,
    estoque: 30
  },
  {
    nome: "Monitor 24\"",
    categoria: "Monitores",
    preco: 1199.00,
    estoque: 8
  },
  {
    nome: "Headset RGB",
    categoria: "Periféricos",
    preco: 249.90,
    estoque: 20
  },
  {
    nome: "Cadeira Gamer",
    categoria: "Móveis",
    preco: 1899.00,
    estoque: 5
  }
])

// ========================
// 4. OPERAÇÕES
// ========================

// --- FIND ---

// Todos os produtos
db.produtos.find()

// Produto específico por nome
db.produtos.find({ nome: "Mouse Gamer" })

// Produtos com preço menor que 300
db.produtos.find({ preco: { $lt: 300 } })

// Produtos da categoria Periféricos
db.produtos.find({ categoria: "Periféricos" })

// Produtos com estoque menor que 10, exibindo só nome e estoque
db.produtos.find(
  { estoque: { $lt: 10 } },
  { _id: 0, nome: 1, estoque: 1 }
)

// --- UPDATE ---

// Atualizar preço do Teclado Mecânico
db.produtos.updateOne(
  { nome: "Teclado Mecânico" },
  { $set: { preco: 349.90 } }
)

// Aumentar estoque do Monitor em 5 unidades
db.produtos.updateOne(
  { nome: "Monitor 24\"" },
  { $inc: { estoque: 5 } }
)

// Atualizar categoria de todos os periféricos para "Periféricos Premium"
db.produtos.updateMany(
  { categoria: "Periféricos" },
  { $set: { categoria: "Periféricos Premium" } }
)

// --- DELETE ---

// Deletar produto específico por nome
db.produtos.deleteOne({ nome: "Headset RGB" })

// Deletar todos os produtos com estoque menor que 6
db.produtos.deleteMany({ estoque: { $lt: 6 } })
