// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { map } from 'rxjs/operators'
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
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

