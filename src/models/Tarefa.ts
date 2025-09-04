import * as enums from '../utils/enums/Tarefa'

class Tarefa {
  nome: string
  categoria: enums.Prioridade
  status: enums.Status
  telefone: string
  id: number

  constructor(
    nome: string,
    categoria: enums.Prioridade,
    status: enums.Status,
    telefone: string,
    id: number
  ) {
    this.nome = nome
    this.categoria = categoria
    this.status = status
    this.telefone = telefone
    this.id = id
  }
}

export default Tarefa
