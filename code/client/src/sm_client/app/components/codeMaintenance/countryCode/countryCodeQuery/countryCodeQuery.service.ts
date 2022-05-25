// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { map } from 'rxjs/operators';
import DataService from '../../../../common/dataservice/dataService';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { CountryCodeQueryRequestDTO } from '../../../../common/dataservice/dto/countryCodeQueryRequestDTO.model';
import { CountryCodeQueryResponseDTO } from '../../../../common/dataservice/dto/CountryCodeQueryResponseDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CountryCodeQueryService {
  dataService: DataService;
  angularDataService: AngularDataService;

  constructor(dataService: DataService, angularDataService: AngularDataService) {
    this.dataService = dataService;
    this.angularDataService = angularDataService;
  }

  getCountryCodeList(params: CountryCodeQueryRequestDTO) {
    return this.angularDataService.getCountryCodeQueryResult(params).pipe(
      map((response: HttpResponse<CountryCodeQueryResponseDTO>) => {
        return response.body;
      }));
  }
}
