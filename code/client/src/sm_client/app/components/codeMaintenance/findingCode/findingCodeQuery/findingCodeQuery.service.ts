'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { FindingCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findingCodeListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
  })

export class FindingCodeQueryService {
    angularDataService: AngularDataService;
 
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getFindingCodeList(params: FindingCodeListRequestDTO ) {
        return this.angularDataService.getFindingCodeList(params).pipe(
            map(response => response.body)
          );
    }

}

