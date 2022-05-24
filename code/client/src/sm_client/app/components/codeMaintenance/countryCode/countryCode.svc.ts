// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';
import { SaveCountryCodeRequestDTO } from '../../../common/dataservice/dto/saveCountryCodeRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CountryCodeService {
    dataService: DataService;
    constructor ( dataService: DataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateCountryCodeRecord(params: SaveCountryCodeRequestDTO) {
         return this.dataService.saveOrUpdateCountryCode(params).then((result:any) => result.data);
    }
}