import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpHeaders, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { EncryptDecryptService } from '../../sharedTools/encryptdecrypt.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';

import { environment } from '../../../../environments/environment';
import lodash from 'lodash';
import { isNullOrUndefined } from '../../utils/objectUtils';
import { Enums } from '../../components/common/enums-angular';

@Injectable()
export class InterceptorService implements HttpInterceptor {
    encryptDecryptService: EncryptDecryptService;
    tipSharedService: TipSharedService;
    
    constructor(
        encryptDecryptService: EncryptDecryptService,
        tipSharedService: TipSharedService
    ){
        this.encryptDecryptService = encryptDecryptService;
        this.tipSharedService = tipSharedService;
    }
    ExcludeURLList = [
        "/sm/login",
        "/api/",
        "template/modal/backdrop.html",
        "template/modal/window.html",
        "/",
        "getCurrentDBDate"
    ];

    //np: reference taken from https://www.c-sharpcorner.com/blogs/encrypt-encrypt-payload-using-angular-11-and-asp-net-core

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        // All HTTP requests are going to go through this
        //All HTTP request except (sm/login and /api calls) are being intercepted for encryption
        //and responses are intercepted to be decrypted


        let excludedURL = this.ExcludeURLList.filter(element => {
            return request.url.includes(element);
        });
        excludedURL = ["a"];
       const modifiedHeader = this.getUpdatedHeaders(request.headers);
       const modifiedReq = this.getUpdatedBodyAndHeader(request, modifiedHeader, excludedURL);

        return next.handle(modifiedReq).pipe(
            map(res => {
                return res
            }),
            catchError((error: HttpErrorResponse) => {
                // Debug logging for all 401 errors
                console.log('HTTP Error caught in interceptor:', error);
                console.log('Error status:', error.status);
                console.log('Error error object:', error.error);
                
                // Check for security violations first 
                // Code added for TFS-2407068: High Severity Security Finding
                // nlp : Commented this block of code as we are in observation mode : 6/30/2025
                // if (error.status === 401 && 
                //     error.error && 
                //     error.error.code === 'SECURITY_VIOLATION') {
                    
                //     console.log('Security violation detected, showing user alert');
                    
                //     // Show security violation dialog using TipSharedService
                //     this.tipSharedService.messageDialogBoxService.show(
                //         "SECURITY_VIOLATION_MESSAGE", 
                //         new Enums().MESSAGE_DIALOG_BOX.OK
                //     );
                // }
                
                // Handle other errors as before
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

        // Bug 2416294: Removed manual setting of Access-Control-Request-Headers
        // This header is restricted by browsers and is set automatically during CORS preflight requests.
        // Manually setting it causes console error: "Refused to set unsafe header"
       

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


    getUpdatedBodyAndHeader(request: HttpRequest<any>, headers: HttpHeaders, excludedURL : string[]){
        let body = request.body;
        let tempHeaders = headers;



        // if (!(excludedURL && excludedURL.length > 0)) {
        //             if (body && body.length > 0) {
        //                body = this.encryptDecryptService.encrypt(sessionStorage.getItem("passphrase"),body);
        //             }
        //     }
           const modifiedReqTemp =  request.clone({
                    headers: tempHeaders,
                    withCredentials: true,
                    body : body
            });
        return modifiedReqTemp;
    }

    canBeDecrypted(request: HttpRequest<any>, excludedURL : string[]){
        //np: Response coming from enponits listed in exculsion list should not be decrypted
        //report responses (i.e. blob responses) are also exculded from the encryption (server side) & decryption (client side) process
        return (!(excludedURL && excludedURL.length > 0)
                && ((request.responseType && request.responseType != "blob") || (!request.responseType)));
    }

    responseSanityCheck(res : HttpResponse<any>){
        return (res.body != null
                && res.body != ""
                && res.body.Response.response != null
                && res.body.Response.response != "");

    }
}
