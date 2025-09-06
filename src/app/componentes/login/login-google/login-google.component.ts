import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';
import { Usuario } from 'src/app/interface/Usuario';
import { AuthService } from 'src/app/service/auth-service.service';
import { UsuarioService } from 'src/app/service/usuario.service';

@Component({
  selector: 'app-login-google',
  templateUrl: './login-google.component.html',
  styleUrls: ['./login-google.component.css']
})
export class LoginGoogleComponent implements OnInit {

  private oAuthService = inject(OAuthService);

    private cadastroEmAndamento!: boolean;

  constructor(private auth: AuthService, private router: Router, private userService: UsuarioService) { }

  async ngOnInit() {
    await this.iniciarConfiguracao();
  }


  async iniciarConfiguracao() {
    const configuracaoAutenticacao: AuthConfig = {
      issuer: 'https://accounts.google.com',
      clientId: '25216946595-ppuvlkdvb2kc3voknf09v06qphq8517k.apps.googleusercontent.com',
      redirectUri: 'http://localhost:4200/entrar-com-google',
      logoutUrl: window.location.origin + '/mural-de-recados',
      scope: 'openid profile email',
      strictDiscoveryDocumentValidation: false,
    };

    this.oAuthService.configure(configuracaoAutenticacao);
    this.oAuthService.setupAutomaticSilentRefresh();

    await this.oAuthService.loadDiscoveryDocumentAndTryLogin();
    const perfil: any = this.oAuthService.getIdentityClaims();

    if (perfil) {
      const usuario: Usuario = {
        nome: perfil['given_name'],
        email: perfil['email'],
        senha: '',
        telefone: ''
      };
     this.verificarSituacaoCadastal(usuario);
    } else {
      this.oAuthService.initLoginFlow();
    }
  }
  verificarSituacaoCadastal(usuario: Usuario) {
    this.userService.buscarUsuarios().subscribe(
      (usuarios) => {
        const usuarioEncontrado = usuarios.find(u => u.email === usuario.email);
        if (usuarioEncontrado) {
          this.auth.finalizarLogin(usuarioEncontrado);
          this.router.navigate(['/mural-de-recados']);
        } else {
          if(this.cadastroEmAndamento && this.cadastroEmAndamento == true){
            return;
          }
          else {
            this.cadastroEmAndamento = true;
            this.auth.cadastrar(usuario).subscribe({
              next: () => {
                this.auth.finalizarLogin(usuario);
                this.router.navigate(['/mural-de-recados']);
              },
              error: () => {
                this.cadastroEmAndamento = false;
              }
            })
          }
        }
    })
  }
}
