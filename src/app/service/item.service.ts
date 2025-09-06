import { Item } from './../interface/Item';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ItemService {

  private readonly API_HOST = environment.api_host

  constructor(private http: HttpClient) { }

  public criarItem(item: Item) {
    const url = `${this.API_HOST}/itens`;
    return this.http.post<Item>(url, item);
  }

  public listarItens() {
    const url = `${this.API_HOST}/itens`;
    return this.http.get<Item[]>(url);
  }

  public apagarItem(id: number) {
    const url = `${this.API_HOST}/itens/${id}`;
    return this.http.delete(url);
  }

  public editarItem(id: number, item: Item) {
    const url = `${this.API_HOST}/itens/${id}`;
    return this.http.put<Item>(url, item);
  }


}
