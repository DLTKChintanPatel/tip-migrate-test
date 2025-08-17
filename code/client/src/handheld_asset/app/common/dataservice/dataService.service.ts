import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  constructor(private http: HttpClient) {}

  // Add data service methods as needed
  getData(url: string): Observable<any> {
    return this.http.get(url);
  }

  postData(url: string, data: any): Observable<any> {
    return this.http.post(url, data);
  }

  putData(url: string, data: any): Observable<any> {
    return this.http.put(url, data);
  }

  deleteData(url: string): Observable<any> {
    return this.http.delete(url);
  }
}