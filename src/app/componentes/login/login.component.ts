import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth-service.service';
import { Usuario } from 'src/app/interface/Usuario';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loading = false;
  hasError = false;
  mensagemErro = '';
  entrarGoogle = false;


  profile: any;
  usuario: Usuario | null = null;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  // criar controls nonNullable — cada control terá valor do tipo string (não string|undefined)
  form = this.fb.group({
    email: this.fb.nonNullable.control('', [Validators.required, Validators.email]),
    senha: this.fb.nonNullable.control('', [Validators.required])
  });

  get f() { return this.form.controls; }

  onSubmit() {
    if (this.form.invalid) return;

    this.loading = true;

    // acessar via controls.value garante ser string
    const email: string = this.form.controls.email.value;
    const senha: string = this.form.controls.senha.value;

    this.auth.login(email, senha).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/mural-de-recados']);
      },
      error: (err: any) => {
        this.loading = false;
        this.hasError = true;
        this.mensagemErro = err?.message ?? err?.error?.message ?? 'Erro desconhecido';
      }
    });
  }

  async onGoogle() {
    this.router.navigate(['/entrar-com-google'])
  }


}
