import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Usuario } from '../interface/Usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

    private readonly API_HOST = environment.api_host;

  constructor(private http: HttpClient) { }

   public editarUsuario(id: number, usuario: Usuario) {
      const url = `${this.API_HOST}/usuarios/${id}`;
      return this.http.put<Usuario>(url, usuario);
    }
    public buscarUsuarios() {
      const url = `${this.API_HOST}/usuarios`;
      return this.http.get<Usuario[]>(url);
    }
}
