import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { CabecalhoComponent } from './componentes/cabecalho/cabecalho.component';
import { RodapeComponent } from './componentes/rodape/rodape.component';
import { MuralComponent } from './componentes/mural/mural.component';
import { CriarItemComponent } from './componentes/criar-item/criar-item.component';
import { CadastrarUsuarioComponent } from './componentes/cadastrar-usuario/cadastrar-usuario.component';
import { LoginComponent } from './componentes/login/login.component';
import { OAuthModule } from 'angular-oauth2-oidc';
import { TelefoneMaskDirective } from './directivs/telefone-mask.directive';
import { EditarItemComponent } from './componentes/editar-item/editar-item.component';
import { EditarUsuarioComponent } from './componentes/editar-usuario/editar-usuario.component';
import { LoginGoogleComponent } from './componentes/login/login-google/login-google.component';

@NgModule({
  declarations: [
    AppComponent,
    CabecalhoComponent,
    RodapeComponent,
    MuralComponent,
    CriarItemComponent,
    CadastrarUsuarioComponent,
    LoginComponent,
    TelefoneMaskDirective,
    EditarItemComponent,
    EditarUsuarioComponent,
    LoginGoogleComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    OAuthModule.forRoot()
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
