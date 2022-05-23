// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { CountryCodeQueryRequestDTO } from '../../../../common/dataservice/dto/countryCodeQueryRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CountryCodeQueryService {
    dataService: DataService;
    constructor ( dataService: DataService ) {
        this.dataService = dataService;
    }

    getCountryCodeList(params : CountryCodeQueryRequestDTO) {
        return this.dataService.getCountryCodeQueryResult(params).then((result: any) => result.data);
    }
}
