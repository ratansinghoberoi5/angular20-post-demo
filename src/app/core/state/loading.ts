import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Loading {
  private _loading:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  loading$ = this._loading.asObservable();
 
  setLoading(isLoading: boolean) {
    this._loading.next(isLoading);
  }
}
