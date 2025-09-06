import { Autor } from 'src/app/interface/Autor';
import { Component, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { Categoria } from 'src/app/interface/enuns/categoria';
import { Item } from 'src/app/interface/Item';
import { Usuario } from 'src/app/interface/Usuario';
import { AuthService } from 'src/app/service/auth-service.service';
import { ItemService } from 'src/app/service/item.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mural',
  templateUrl: './mural.component.html',
  styleUrls: ['./mural.component.css']
})
export class MuralComponent implements OnInit, OnChanges {

   showModalCriacao = false;
   showModalExclusao = false;
   showModalEdicao = false;

   itemSelecionado : Item | null = null;

   usuarioLogado: Usuario | null = null;

   categoriaSelecionada: string = '';
   campoBusca: string = '';

   hasUsuarioLogado: boolean = false;

   categoria = Categoria;
   itens: Item[] = [];
   itensFiltrados: Item[] = [];
  labels = ['🎉 Evento', '💰 Venda', '📌 Outros'];

  constructor(private authService: AuthService, private itemService: ItemService) { }

  ngOnInit(): void {
    this.authService.usuario$.subscribe((usuario) => {
      this.usuarioLogado = usuario;
      this.hasUsuarioLogado = !!usuario;
    });
    this.itemService.listarItens().subscribe((itens) => {
      this.itens = itens;
      this.itensFiltrados = itens;

      const state = history.state as { usuarioAtualizado?: boolean };

      if(state?.usuarioAtualizado) {
        this.atualizarListaItens();
      }
    })
    this.verificaUsuarioLogado();
  }
  ngOnChanges(): void {
      this.validarSeUsuarioAtualizado();
  }

  validarSeUsuarioAtualizado() {

  }
  atualizarListaItens() {
    if(this.usuarioLogado && this.usuarioLogado.id) {

      const autor: Autor = {
        id: this.usuarioLogado?.id,
        nome: this.usuarioLogado?.nome,
        email: this.usuarioLogado?.email,
        telefone: this.usuarioLogado?.telefone
      };

      for(let i = 0; i < this.itens.length; i++) {
        if(this.itens[i].autor.id == autor.id) {
          if(!this.itens[i].autor.telefone) {
            this.itens[i].autor.telefone = '';
          }
          this.itens[i].autor = autor;
          this.itemService.editarItem(this.itens[i].id ?? -1, this.itens[i]).subscribe(() => {
            this.itensFiltrados[i].autor = autor;
          });
        }
      }
    }

  }

  criarItem(item: Item) {
    alert('Item criado com sucesso!');

    this.itensFiltrados.unshift(item);
    this.itensFiltrados = [...this.itensFiltrados];

    this.itens.unshift(item);
    this.itens = [...this.itens];

    this.showModalCriacao = false;
  }

  editarItem(item: Item) {
    this.itemSelecionado = item;
    this.showModalEdicao = true;
  }
  verificaUsuarioLogado() {
    this.hasUsuarioLogado = this.usuarioLogado != null;
  }

  aplicarFiltro(categoria: string) {
    if (categoria === '') {
      this.itensFiltrados = this.itens;
      return;
    }
    this.itensFiltrados = this.itens.filter((item) => item.categoria === categoria);
  }

  validaCriadorItem(item: Item) {
    if(this.hasUsuarioLogado) {
      if(item.autor.id === this.usuarioLogado?.id) {
        return true;
      }
    }
    return false;
  }
  confirmarExclusao() {
    if (!this.itemSelecionado) return;

    this.itemService.apagarItem(this.itemSelecionado.id ?? 0).subscribe(() => {
      this.itens = this.itens.filter(i => i.id !== this.itemSelecionado!.id);
      this.itensFiltrados = this.itensFiltrados.filter(i => i.id !== this.itemSelecionado!.id);
      this.showModalExclusao = false;
      this.itemSelecionado = null;
    });
  }

  cancelarExclusao() {
    this.showModalExclusao = false;
    this.itemSelecionado = null;
  }

  abrirModalExcluir(item: Item) {
    this.itemSelecionado = item;
    this.showModalExclusao = true;
  }
  //faz a busca para adicionar esse metodo no input no html chamamos ele com o (keyup)
  filtrarItemPorTituloOuDescricao(descricao: string) {
    this.campoBusca = descricao.trim().toLowerCase();
    if(descricao) {
      this.itensFiltrados = this.itens.filter(
        item => item.descricao.toLowerCase().includes(this.campoBusca) || item.titulo.toLowerCase().includes(this.campoBusca));
    } else {
      this.itensFiltrados = this.itens;
    }
  }
}
