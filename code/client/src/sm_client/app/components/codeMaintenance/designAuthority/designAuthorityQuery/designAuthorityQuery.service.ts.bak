import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DesignAuthorityListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/designAuthorityListRequestDTO.model';
'use strict';

@Injectable({
    providedIn: 'root',
  })
export class DesignAuthorityQueryService {
    angularDataService: AngularDataService;  

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getDesignAuthorityList(params: DesignAuthorityListRequestDTO) {
      return this.angularDataService.getDesignAuthorityList(params).pipe(
        map(response => response.body)
      );
    }
}