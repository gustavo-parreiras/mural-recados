import { Autor } from './../../interface/Autor';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Item } from 'src/app/interface/Item';
import { Usuario } from 'src/app/interface/Usuario';
import { AuthService } from 'src/app/service/auth-service.service';
import { ItemService } from 'src/app/service/item.service';

@Component({
  selector: 'app-criar-item',
  templateUrl: './criar-item.component.html',
  styleUrls: ['./criar-item.component.css']
})
export class CriarItemComponent implements OnInit {

  constructor(private formBuilder: FormBuilder, private itemService: ItemService, private authService: AuthService) {
    this.form = this.formBuilder.group({
      titulo: this.formBuilder.nonNullable.control('', [Validators.required, Validators.maxLength(80)]),
      descricao: this.formBuilder.nonNullable.control('', [Validators.required]),
      categoria: this.formBuilder.nonNullable.control('', [Validators.required]),
      checkbox : this.formBuilder.nonNullable.control(''),
      telefone: this.formBuilder.nonNullable.control('')
    });
   }

  @Output() created = new EventEmitter<Item>();
  @Output() closed = new EventEmitter();

  checkboxValue = false;
  form!: FormGroup;
  categorias = ['Evento', 'Venda', 'Outros'];

  private usuarioLogado: Usuario | null = null

  ngOnInit(): void {
    this.authService.usuario$.subscribe((usuario) => {
      this.usuarioLogado = usuario;
    });
  }

  close() {
    this.closed.emit();
  }

  submit() {
    if(this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const autor : Autor = {
      id: this.usuarioLogado?.id ?? 0,
      nome: this.usuarioLogado?.nome ?? '',
      email: this.usuarioLogado?.email ?? '',
      telefone: this.form.value.telefone
    };
    if(this.checkboxValue) {
      autor.telefone = this.usuarioLogado?.telefone
    }
    const itemCriado : Item = {
      titulo: this.form.value.titulo,
      descricao: this.form.value.descricao,
      autor: autor,
      categoria: this.form.value.categoria
    };
    this.itemService.criarItem(itemCriado).subscribe((item) => {
      this.created.emit(item);
      this.close();
    });
  }

  getErroTitulo() {
    const control = this.form.get('titulo');
    if (!control) return null;

    const errors = control.errors;
    if (!errors) return null;
    if (!control.touched && !control.dirty) return null;

    if (errors['required']) return 'Título é obrigatório';
    if (errors['maxlength']) return 'Título deve ter no máximo 80 caracteres';
    return null;
  }

  getErroDescricao() {
    const control = this.form.get('descricao');
    if (!control) return null;

    const errors = control.errors;
    if (!errors) return null;
    if (!control.touched && !control.dirty) return null;

    if (errors['required']) return 'Descrição é obrigatória';
    return null;
  }

  getErroCategoria() {
    const control = this.form.get('categoria');
    if (!control) return null;

    const errors = control.errors;
    if (!errors) return null;
    if (!control.touched && !control.dirty) return null;

    if (errors['required']) return 'Categoria é obrigatória';
    return null;
  }

  validarTelefonePerfil(){
    return this.checkboxValue && !this.usuarioLogado?.telefone
  }

}
