'use strict';
import { map } from 'rxjs/operators'
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { VoidChIdentificationStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/voidChIdentificationStatusRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class ChVoidComplaintFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    chVoidChIdentificationStatus(params : VoidChIdentificationStatusRequestDTO) {
        return this.angularDataService.chVoidChIdentificationStatus(params).pipe(
            map(response => response.body)
        );
    }
}

