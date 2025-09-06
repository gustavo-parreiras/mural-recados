import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Autor } from 'src/app/interface/Autor';
import { Categoria } from 'src/app/interface/enuns/categoria';
import { Item } from 'src/app/interface/Item';
import { Usuario } from 'src/app/interface/Usuario';
import { AuthService } from 'src/app/service/auth-service.service';
import { ItemService } from 'src/app/service/item.service';


@Component({
  selector: 'app-editar-item',
  templateUrl: './editar-item.component.html',
  styleUrls: ['./editar-item.component.css']
})
export class EditarItemComponent implements OnInit {

  form!: FormGroup;
  categorias = ['Evento', 'Venda', 'Outros'];
  checkboxValue = false;

  @Input()
  itemParaEditar: Item | null = null;
  @Output()
  created = new EventEmitter<Item>();

  @Output()
  closed = new EventEmitter();

  private usuarioLogado: Usuario | null = null

  constructor(private formBuilder: FormBuilder, private itemService: ItemService, private authService: AuthService) {
     this.form = this.formBuilder.group({
          titulo: this.formBuilder.nonNullable.control('', [Validators.required, Validators.maxLength(80)]),
          descricao: this.formBuilder.nonNullable.control('', [Validators.required]),
          categoria: this.formBuilder.nonNullable.control('', [Validators.required]),
          checkbox : this.formBuilder.nonNullable.control(''),
          telefone: this.formBuilder.nonNullable.control('')
        });
   }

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
      if(this.itemParaEditar) {
        if(this.checkboxValue) {
          this.itemParaEditar.autor.telefone = this.usuarioLogado?.telefone
        }
        else {
          this.itemParaEditar.autor.telefone = this.form.value.telefone
        }
      }

      this.itemService.editarItem(this.itemParaEditar?.id ?? 0, this.itemParaEditar as Item).subscribe((item) => {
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
