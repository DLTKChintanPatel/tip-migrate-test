import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DesignAuthorityListRequestDTO } from './../../../../common/dataservice/dto/designAuthorityListRequestDTO.model';
// LINT_TAG E1A6F76DB1441ABD177AECD53BB08B19F5A4AF4A1C6C3875AA15EC9329D44509
'use strict';

@Injectable({
    providedIn: 'root',
  })
export class DesignAuthorityQueryService {
    angularDataService: AngularDataService;

    getDesignAuthorityList(params: DesignAuthorityListRequestDTO) {
        return this.angularDataService.getDesignAuthorityList(params).pipe(
          map(response => response.body)
        );
      }    

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }
}