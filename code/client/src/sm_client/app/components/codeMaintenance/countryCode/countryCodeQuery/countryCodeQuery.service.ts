// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import DataService from '../../../../common/dataservice/dataService';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { CountryCodeQueryRequestDTO } from '../../../../common/dataservice/dto/countryCodeQueryRequestDTO.model';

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
      map(response => response.body)
    );
  }
}
