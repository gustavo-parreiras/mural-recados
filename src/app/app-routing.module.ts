import { NgModule } from '@angular/core';
import { RouteReuseStrategy, RouterModule, Routes } from '@angular/router';
import { AppRouteReuseStrategy } from './app-route-reuse-strategy'

import { MuralComponent } from './componentes/mural/mural.component';
import { LoginComponent } from './componentes/login/login.component';
import { CadastrarUsuarioComponent } from './componentes/cadastrar-usuario/cadastrar-usuario.component';
import { EditarUsuarioComponent } from './componentes/editar-usuario/editar-usuario.component';
import { LoginGoogleComponent } from './componentes/login/login-google/login-google.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'mural-de-recados',
    pathMatch: 'full',
    data: {
      reuseComponent: true
    }
  },
  {
    path: 'mural-de-recados',
    component: MuralComponent,
    data: {
      reuseComponent: true
    }
  },
  { path: 'login',
    component: LoginComponent
  },
  { path: 'cadastro',
    component: CadastrarUsuarioComponent
  },
  {
    path: 'editar-cadastro',
    component: EditarUsuarioComponent
  },
  {
    path: 'entrar-com-google',
    component: LoginGoogleComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {onSameUrlNavigation: 'reload'})],
  exports: [RouterModule],
  providers: [
    {provide: RouteReuseStrategy, useClass: AppRouteReuseStrategy}
  ],
 })
export class AppRoutingModule { }

