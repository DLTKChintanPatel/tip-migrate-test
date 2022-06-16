import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import lodash from 'lodash';

@Injectable()
export class InterceptorService implements HttpInterceptor {

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        // All HTTP requests are going to go through this method
        const modifiedHeader = this.getUpdatedHeaders(request.headers);
        const modifiedReq = request.clone({
            headers: modifiedHeader,
            withCredentials: true,
          });
        
        return next.handle(modifiedReq).pipe(
            map(res => {
                console.log("Passed through the interceptor in response");
                return res
            }),
            catchError((error: HttpErrorResponse) => {
                let errorMsg = '';
                if (error.error instanceof ErrorEvent) {
                    console.log('This is client side error');
                    errorMsg = `Error: ${error.error.message}`;
                } else {
                    console.log('This is server side error');
                    errorMsg = `Error Code: ${error.status},  Message: ${error.message}`;
                }
                console.log(errorMsg);
                return throwError(error);
            })
        );
    }

    getUpdatedHeaders(oldHeaders: HttpHeaders) {
        let newHeaders = oldHeaders;

        if (lodash.isNull(newHeaders)) {
            newHeaders = new HttpHeaders();
        }
        if(!newHeaders.has('Content-Type')) {
            newHeaders = this.updateHeaderProperties(newHeaders, 'Content-Type', 'application/json');
        } else if (newHeaders.get('Content-Type') == ""){
            newHeaders = newHeaders.delete("Content-Type");
        }
        newHeaders = this.updateHeaderProperties(newHeaders, 'Access-Control-Request-Headers', 'content-type');

        return newHeaders;
    }

    updateHeaderProperties(oldHeaders: HttpHeaders, propertyName: string, propertyValue: string) {
        let newHeaders = oldHeaders;

        if (newHeaders.has(propertyName)) {
            newHeaders = newHeaders.set(propertyName, propertyValue);
        } else {
            newHeaders = newHeaders.append(propertyName, propertyValue);
        }

        return newHeaders;
    }
}
