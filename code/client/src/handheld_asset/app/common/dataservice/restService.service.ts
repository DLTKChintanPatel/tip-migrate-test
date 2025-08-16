import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RestService {
  private baseUrl = '';
  private apiPath = '';

  setBaseUrl(url: string): void {
    this.baseUrl = url;
  }

  setApiPath(path: string): void {
    this.apiPath = path;
  }

  getUrl(): string {
    return this.baseUrl + this.apiPath;
  }

  getBaseUrl(): string {
    return this.baseUrl;
  }

  getApiPath(): string {
    return this.apiPath;
  }
}