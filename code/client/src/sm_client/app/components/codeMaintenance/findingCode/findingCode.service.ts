'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { FindingCodeDeleteOrReactivateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findingCodeDeleteOrReactivateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root'
})

export class FindingCodeService {
    angularDataService: AngularDataService;
 
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    deleteOrReactivateFindingCode(params: FindingCodeDeleteOrReactivateRequestDTO) {
      return this.angularDataService.deleteOrReactivateFindingCode(params);
      .pipe(map(response => response.body));
    }
  
}