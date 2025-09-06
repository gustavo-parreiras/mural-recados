import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, catchError, delay, map, Observable, of, tap, throwError } from 'rxjs';
import { Usuario } from '../interface/Usuario';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';
import { isPlatformBrowser } from '@angular/common';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly API_HOST = environment.api_host;

  private usuarioLogadoSubject = new BehaviorSubject<boolean>(false);
  usuarioLogado$ = this.usuarioLogadoSubject.asObservable();

  perfilDoUsuario: any;

  private usuarioSubject = new BehaviorSubject<Usuario | null>(null);
  usuario$ = this.usuarioSubject.asObservable();

  constructor( private http: HttpClient) {
    const raw = localStorage.getItem('usuario');
    if (raw) {
      this.usuarioSubject.next(JSON.parse(raw));
    }
   }

  setUsuarioLogado(status: boolean) {
    this.usuarioLogadoSubject.next(status);
  }

  isLogged(): boolean {
    return !!this.usuarioSubject.value;
  }

  login(email: string, senha: string): Observable<Usuario> {
    const url = `${this.API_HOST}/usuarios`;
    return this.http.get<Usuario[]>(url).pipe(
      map(usuarios => {
        const usuario = usuarios.find(u => u.email === email);
        if (!usuario) {
          throw new Error('Usuário não encontrado');
        }
        if (usuario.senha !== senha) {
          throw new Error('Senha incorreta');
        }
        return usuario;
      }),
      tap(usuario => {
       this.finalizarLogin(usuario);
      })
    );
  }

  cadastrar(usuario: Usuario): Observable<Usuario> {
    const url = `${this.API_HOST}/usuarios`;
   return this.http.post<Usuario>(url, usuario).pipe(
    tap(usuario =>{
      this.usuarioSubject.next(usuario);
      localStorage.setItem('usuario', JSON.stringify(usuario));
      this.usuarioLogadoSubject.next(true);
    }),
    catchError(err => {
      return throwError(() => new Error(err.message));
    })
   );
  }

  sair() {
    this.usuarioSubject.next(null);
    localStorage.removeItem('usuario');
  }

  /* link para a API de login do google para obter o clientID https://console.cloud.google.com/auth/clients?organizationId=0&project=astral-trees-470613-p1*/

  public finalizarLogin(usuario: Usuario) {
    this.usuarioSubject.next(usuario);
    this.setUsuarioLogado(true);
    localStorage.setItem('usuario', JSON.stringify(usuario));
  }

}
