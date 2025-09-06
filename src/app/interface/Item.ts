import { Autor } from "./Autor";
import { Categoria } from "./enuns/categoria";

export interface Item {
  id?: number;
  titulo: string;
  descricao: string;
  autor: Autor;
  categoria: Categoria;
}