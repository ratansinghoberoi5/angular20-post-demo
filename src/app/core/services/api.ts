import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { User } from '../utils/data-type';
 
@Injectable({ providedIn: 'root' })
export class Api {
  constructor(private http: HttpClient) {}
 
  createPost(payload: User): Observable<any> {
    return this.http.post('https://httpbin.org/delay/5', payload).pipe((map((res:any)=> JSON.parse(res.data))));
  }
}