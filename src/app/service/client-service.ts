import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import { Observable } from 'rxjs';
import { Client } from '../model/client.model';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  
  elementApiUrl = 'http://localhost:8081/api/v1/services'

  constructor(private http: HttpClient){}

  clientRegister(element: Client ): Observable<Client >{
    return this.http.post<Client >(this.elementApiUrl, element);
  }

}
