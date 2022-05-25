// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { map } from 'rxjs/operators';
import DataService from '../../../../common/dataservice/dataService';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { SaveCountryCodeRequestDTO } from '../../../../common/dataservice/dto/saveCountryCodeRequestDTO.model';
import { SaveCountryCodeResponseDTO } from '../../../../common/dataservice/dto/saveCountryCodeResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class CountryCodeFormViewService {
    dataService: DataService;
    angularDataService: AngularDataService;

    constructor(dataService: DataService, angularDataService: AngularDataService) {
        this.dataService = dataService;
        this.angularDataService = angularDataService;
    }

    saveOrUpdateCountryCode(params: SaveCountryCodeRequestDTO) {
        return this.angularDataService.saveOrUpdateCountryCode(params).pipe(
          map((response: HttpResponse<SaveCountryCodeResponseDTO>) => {
            return response.body;
          }));
      }
}

