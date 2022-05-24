// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { SaveCountryCodeRequestDTO } from '../../../../common/dataservice/dto/saveCountryCodeRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class CountryCodeFormViewService {
    dataService: DataService;
    constructor ( dataService: DataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateCountryCode(params: SaveCountryCodeRequestDTO) {
        return this.dataService.saveOrUpdateCountryCode(params).then((result: any) => result.data);
    }
}

