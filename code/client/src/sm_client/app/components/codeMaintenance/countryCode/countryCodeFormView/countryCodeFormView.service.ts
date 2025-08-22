// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SaveCountryCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveCountryCodeRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class CountryCodeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateCountryCode(params: SaveCountryCodeRequestDTO) {
        return this.angularDataService.saveOrUpdateCountryCode(params).pipe(
          map(res => res.body));
      }
}

