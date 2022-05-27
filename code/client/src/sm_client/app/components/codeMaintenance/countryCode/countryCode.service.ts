// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import DataService from '../../../common/dataservice/dataService';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { SaveCountryCodeRequestDTO } from '../../../common/dataservice/dto/saveCountryCodeRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CountryCodeService {
  dataService: DataService;
  angularDataService: AngularDataService;

  constructor(dataService: DataService, angularDataService: AngularDataService) {
    this.dataService = dataService;
    this.angularDataService = angularDataService;
  }

  deleteOrReactivateCountryCodeRecord(params: SaveCountryCodeRequestDTO) {
    return this.angularDataService.saveOrUpdateCountryCode(params)
      .pipe(map(response => response.body));
  }
}
