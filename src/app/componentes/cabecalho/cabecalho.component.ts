import { Component, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Usuario } from 'src/app/interface/Usuario';
import { AuthService } from 'src/app/service/auth-service.service';

@Component({
  selector: 'app-cabecalho',
  templateUrl: './cabecalho.component.html',
  styleUrls: ['./cabecalho.component.css']
})
export class CabecalhoComponent implements OnInit, OnDestroy{

  usuario: Usuario | null = null

  hasUsuarioLogado: boolean = false;
  private sub?: Subscription;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.sub = this.auth.usuario$.subscribe(u => {
      this.usuario = u;
      this.hasUsuarioLogado = !!u;
    });
  }
  sair() {
    this.auth.sair();
    this.router.navigate(['/']);
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }

  showLogin() {
    this.router.navigate(['/login']);
  }
  editarRegistro() {
    this.router.navigate(['/editar-cadastro'])
  }
}
