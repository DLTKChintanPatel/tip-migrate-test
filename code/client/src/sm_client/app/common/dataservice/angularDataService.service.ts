// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import DataService from './dataService';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { tap, catchError, debounceTime } from 'rxjs/operators';
import { showModal } from '../../utils/htmlComponentUtils'
import { CountryCodeQueryRequestDTO } from './dto/countryCodeQueryRequestDTO.model';
import { CountryCodeQueryResponseDTO } from './dto/CountryCodeQueryResponseDTO.model';
import { SaveCountryCodeRequestDTO } from './dto/saveCountryCodeRequestDTO.model';
import { SaveCountryCodeResponseDTO } from './dto/saveCountryCodeResponseDTO.model';
import { defer, throwError } from 'rxjs';
import { PartCriticalityCodeListRequestDTO } from './dto/partCriticalityCodeListRequestDTO.model';
import { PartCriticalityCodeListResponseDTO } from './dto/partCriticalityCodeListResponseDTO.model';
import { PartCriticalityUpdateRequestDTO } from './dto/partCriticalityUpdateRequestDTO.model';
import { PartCriticalityUpdateResponseDTO } from './dto/partCriticalityUpdateResponseDTO.model';
import { SpcMachineListResponseDTO } from './dto/spcMachineListResponseDTO.model';
import { ActionCodeDeleteOrReactivateRequestDTO } from './dto/actionCodeDeleteOrReactivateRequestDTO.model';
import { ActionCodeListRequestDTO } from './dto/actionCodeListRequestDTO.model';
import { ActionCodeListResponseDTO } from './dto/actionCodeListResponseDTO.model';
import { BaseDTO } from './dto/baseDTO.model';
import lodash from "lodash";
import { MemoRequestDTO } from './dto/memoRequestDTO.model';
import { MemoResponseDTO } from './dto/memoResponseDTO.model';
import { ActionCodeUpdateResponseDTO } from './dto/actionCodeUpdateResponseDTO.model';
import { ActionCodeUpdateRequestDTO } from './dto/actionCodeUpdateRequestDTO.model';
import { BinLocationListResponseDTO } from './dto/binLocationListResponseDTO.model';
import { BinLocationListRequestDTO } from './dto/binLocationListRequestDTO.model';
import { BinLocationUpdateRequestDTO } from './dto/binLocationUpdateRequestDTO.model';
import { BinLocationUpdateResponseDTO } from './dto/binLocationUpdateResponseDTO.model';
import { SpcMachinesUpdateRequestDTO } from './dto/spcMachineUpdateRequestDTO.model';
import { SpcMachinesUpdateResponseDTO } from './dto/spcMachineUpdateResponseDTO.model';
import { ProductGroupListResponseDTO } from './dto/productGroupListResponseDTO.model';
import { ProductGroupListRequestDTO } from './dto/productGroupListReqeustDTO.model';
import { ProductGroupUpdateRequestDTO } from './dto/productGroupUpdateRequestDTO.model';
import { ProductGroupUpdateResponseDTO } from './dto/productGroupUpdateResponseDTO.model';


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

    doPut<T>(api: any, queryData: any, hideLoadPanel: any = null, customHeader: any = null) {
        return defer(() => {
            const url = this.getBaseApiUrl() + api;
            let queryJson = JSON.stringify(queryData);
            this.updateLoggedInUsers();
            let ms = new Date().getTime();
    
            // console.info('DataService::doPut Url and parameters: ', [ url, queryData ]);
    
            this.updateRequests(hideLoadPanel);
            this.detectNewUserLogin();
    
            if (!customHeader) customHeader = {};
    
            return this.http.put<T>(url, queryJson, { observe: 'response' }).pipe(
                tap(
                    response => {
                        console.info('DataService::doPut Url and ms: ', [url, new Date().getTime() - ms]);
                        this.updateResponses(hideLoadPanel);
                        this.updateSessionTimeout();
                        if (!this.getPollForLoggedInUsersTimeout()) {
                            this.pollForLoggedInUsers();
                        }
                        return response;
                    }
                ),
                catchError((response: HttpErrorResponse) => {
                    console.error('Server Request Error Response: ', response);
                    console.info('response: ', response.statusText);
                    if (response.status == 401 || response.statusText == 'Unauthorized') {
                        let vari = this.getLanguage();
                        if (!vari || !vari[0]) {
                            vari = [];
                            vari.push({ "LOGIN_EXPIRED_RELOGIN": "Invalid login id or Password or Access" });
                        }
                        showModal('#loggedoutMessage'); //Modal will redirect user to home.html
                    }
                    this.updateResponses(hideLoadPanel);
                    return throwError(response);
                }),
            );
        });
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

    updateResponses(hideLoadPanel: boolean | null) {
        this.dataService.updateReponses(hideLoadPanel);
    }

    updateSessionTimeout() {
        this.dataService.updateSessionTimout();
    }

    pollForLoggedInUsers() {
        this.dataService.pollForLoggedInUsers("ServiceCall");
    }

    isUndefinedOrNull(obj) {
        return lodash.isNil(obj);
    }


    // server calls
    getCountryCodeQueryResult(params: CountryCodeQueryRequestDTO) {
        return this.doPut<CountryCodeQueryResponseDTO>("cm/getCountryCodeQueryResult", params);
    }

    saveOrUpdateCountryCode(params: SaveCountryCodeRequestDTO) {
        return this.doPut<SaveCountryCodeResponseDTO>("cm/saveOrUpdateCountryCode", params);
    }

    saveOrUpdatePartCriticality(params: PartCriticalityUpdateRequestDTO) {
        return this.doPut<PartCriticalityUpdateResponseDTO>('cm/updateSavePartCriticality', params);
    }

    listPartCriticalities(params: PartCriticalityCodeListRequestDTO) {
        return this.doPut<PartCriticalityCodeListResponseDTO>('cm/listPartCriticalities', params);
    }
    
    listSpcMachines(params) {
        return this.doPut<SpcMachineListResponseDTO>('spc/listSpcMachines', params);
    }
    
    deleteOrReactivateActionCode(params: ActionCodeDeleteOrReactivateRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteOrReactivateActionCode', params);
    }

    listActionCodes(params: ActionCodeListRequestDTO) {
        return this.doPut<ActionCodeListResponseDTO>('cm/listActionCodes', params);
    }

    saveOrUpdateActionCode(params : ActionCodeUpdateRequestDTO) {
        return this.doPut<ActionCodeUpdateResponseDTO>('cm/updateSaveActionCode', params);
    }
 
    getBinLocationList(params: BinLocationListRequestDTO) {
        return this.doPut<BinLocationListResponseDTO>('cm/getBinLocationList', params);
    }

    saveUpdateBinLocation(params: BinLocationUpdateRequestDTO) {
        return this.doPut<BinLocationUpdateResponseDTO>('cm/updateSaveBinLocation', params);
    }


    saveOrUpdateSpcMachine(params: SpcMachinesUpdateRequestDTO) {
        return this.doPut<SpcMachinesUpdateResponseDTO>('spc/updateSaveSpcMachine', params);
    }

    getProductGroupList(params: ProductGroupListRequestDTO) {
        return this.doPut<ProductGroupListResponseDTO>('ch/getProductGroupList', params);
    }

    saveUpdateProductGroup(params: ProductGroupUpdateRequestDTO) {
        return this.doPut<ProductGroupUpdateResponseDTO>('ch/saveUpdateProductGroup', params);
    }
 
 
    getMemo(memoRequestDto : MemoRequestDTO) {
        if (this.isUndefinedOrNull(memoRequestDto.businessUnit)) {
            throw 'getMemo::memoRequestDto missing businessUnit';
        }
        if (this.isUndefinedOrNull(memoRequestDto.moduleType)) {
            throw 'getMemo::memoRequestDto missing moduleType';
        }
        if (this.isUndefinedOrNull(memoRequestDto.rStatus)) {
            throw 'getMemo::memoRequestDto missing rStatus';
        }
        if (this.isUndefinedOrNull(memoRequestDto.mtsn)) {
            memoRequestDto.mtsn = 0;
        }

        return this.doPut<MemoResponseDTO>('memo', memoRequestDto, true);
    }
}
