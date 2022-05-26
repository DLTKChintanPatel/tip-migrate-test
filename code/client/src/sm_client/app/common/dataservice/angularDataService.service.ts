// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import DataService from './dataService';
import { HttpClient } from '@angular/common/http';
import { tap, catchError } from 'rxjs/operators';
import { showModal } from '../../utils/htmlComponentUtils'

@Injectable({
    providedIn: 'root',
})

export class AngularDataService {
    dataService: DataService;

    constructor(private http: HttpClient, dataService: DataService) {
        this.dataService = dataService;
        this.http = http;
    }

    getBaseApiUrl() {
        return this.dataService.API_BASE_URL;
    }

    getPollForLoggedInUsersTimeout() {
        return this.dataService.pollForLoggedInUsersTimeout;
    }

    getLanguage() {
        return this.dataService.vari;
    }

    doPut(api: any, queryData: any, hideLoadPanel: any = null, customHeader: any = null) {
        const url = this.getBaseApiUrl() + api;
        let queryJson = JSON.stringify(queryData);
        this.updateLoggedInUsers();
        let ms = new Date().getTime();

        // console.info('DataService::doPut Url and parameters: ', [ url, queryData ]);

        this.updateRequests(hideLoadPanel);
        this.detectNewUserLogin();

        if (!customHeader) customHeader = {};

        return this.http.put<any>(url, queryJson, { observe: 'response' }).pipe(
            tap(response => {
                console.info('DataService::doPut Url and ms: ', [url, new Date().getTime() - ms]);
                this.updateReponses(hideLoadPanel);
                this.updateSessionTimout();
                if (!this.getPollForLoggedInUsersTimeout()) {
                    this.pollForLoggedInUsers();
                }
                return response;
            }),
            catchError(response => {
                console.error('Server Request Error: ', response);
                console.info('response: ', response.statusText);
                if (response.status == 401 || response.statusText == 'Unauthorized') {
                    let vari = this.getLanguage();
                    if (!vari || !vari[0]) {
                        vari = [];
                        vari.push({ "LOGIN_EXPIRED_RELOGIN": "Invalid login id or Password or Access" });
                    }
                    showModal('#loggedoutMessage'); //Modal will redirect user to home.html
                }
                this.updateReponses(hideLoadPanel);
                return response;
            })
        );
    }

    updateLoggedInUsers() {
        this.dataService.updateLoggedInUsers("ServiceCall");
    }

    updateRequests(hideLoadPanel: boolean | null) {
        this.dataService.updateRequests(hideLoadPanel);
    }

    detectNewUserLogin() {
        this.dataService.detectNewUserLogin();
    }

    updateReponses(hideLoadPanel: boolean | null) {
        this.dataService.updateReponses(hideLoadPanel);
    }

    updateSessionTimout() {
        this.dataService.updateSessionTimout();
    }

    pollForLoggedInUsers() {
        this.dataService.pollForLoggedInUsers("ServiceCall");
    }

    // server calls
    getCountryCodeQueryResult(params: any) {
        return this.doPut("cm/getCountryCodeQueryResult", params);
    }

    saveOrUpdateCountryCode(params: any) {
        return this.doPut("cm/saveOrUpdateCountryCode", params);
    }

    saveOrUpdatePartCriticality(params: any) {
        return this.doPut('cm/updateSavePartCriticality', params);
    }
    listPartCriticalities(params: any) {
        return this.doPut('cm/listPartCriticalities', params);
    }

}
