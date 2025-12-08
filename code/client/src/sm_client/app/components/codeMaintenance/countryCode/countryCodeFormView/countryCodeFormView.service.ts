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

