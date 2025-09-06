import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Usuario } from 'src/app/interface/Usuario';
import { AuthService } from 'src/app/service/auth-service.service';
import { UsuarioService } from 'src/app/service/usuario.service';

@Component({
  selector: 'app-editar-usuario',
  templateUrl: './editar-usuario.component.html',
  styleUrls: ['./editar-usuario.component.css']
})
export class EditarUsuarioComponent implements OnInit {

  loading = false;
  usuarioLogado: Usuario | null = null;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router, private usuarioService: UsuarioService) {}

    form = this.fb.group({
      nome: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(2)]),
      email: this.fb.nonNullable.control('', [Validators.required, Validators.email]),
      senha: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(4)]),
      confirmaSenha: this.fb.nonNullable.control('', [Validators.required]),
      telefone: this.fb.nonNullable.control('')
    }, {
      validators: [this.senhasIguaisValidator('senha', 'confirmaSenha')]
    });

    get f() { return this.form.controls; }

    ngOnInit(): void {
      this.auth.usuario$.subscribe((usuario => this.usuarioLogado = usuario))
    }

    onSubmit() {
      if (this.form.invalid) {
        alert('Dados inválidos');
        return;
      }
      this.loading = true;
      if(this.usuarioLogado && this.usuarioLogado.id){
        this.usuarioService.editarUsuario(this.usuarioLogado?.id, this.usuarioLogado).subscribe(
          (usuario) =>{
            localStorage.setItem('usuario', JSON.stringify(usuario));
            this.router.navigate(['/mural-de-recados'], { state: { usuarioAtualizado: true}})
          })
      }
    }

    getErroNome(): string | null {
      const control = this.f['nome'];
      const errors = this.f['nome'].errors;
      if (!errors) return null;
      if (!control.touched && !control.dirty) return null;
      if (errors['required']) return 'Nome é obrigatório';
      if (errors['minlength']) return 'Nome deve ter no mínimo 2 caracteres';
      return null;
    }

    getErroEmail(): string | null {
      const control = this.f['email'];
      const errors = this.f['email'].errors;
      if (!errors) return null;
      if (!control.touched && !control.dirty) return null;
      if (errors['required']) return 'Email é obrigatório';
      if (errors['email']) return 'Email inválido';
      return null;
    }

    getErroSenha(): string | null {
      const control = this.f['senha'];
      const errors = this.f['senha'].errors;
      if (!errors) return null;
      if (!control.touched && !control.dirty) return null;
      if (errors['required']) return 'Senha é obrigatória';
      if (errors['minlength']) return 'Senha deve ter no mínimo 4 caracteres';
      return null;
    }

    getErroConfirmaSenha(): string | null {
      const control = this.f['confirmaSenha'];
      if (!control.touched && !control.dirty) return null;
      if (this.form.errors?.['senhasDiferentes']) return 'Senhas não conferem';
      const errors = control.errors;
      if (!errors) return null;
      if (errors['required']) return 'Confirmação da senha é obrigatória';

      return null;
    }
    senhasIguaisValidator(senhaField: string, confirmaField: string) {
      return (formGroup: AbstractControl): ValidationErrors | null => {
        const senha = formGroup.get(senhaField);
        const confirma = formGroup.get(confirmaField);
        if (!senha || !confirma) return null;
        return senha.value === confirma.value ? null : { senhasDiferentes: true };
      };
    }

    voltar() {
      this.router.navigate(['/']);
    }
}
