'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CountryCodeQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/countryCodeQueryRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CountryCodeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getCountryCodeList(params: CountryCodeQueryRequestDTO) {
    return this.angularDataService.getCountryCodeQueryResult(params).pipe(
      map(response => response.body)
    );
  }
}
