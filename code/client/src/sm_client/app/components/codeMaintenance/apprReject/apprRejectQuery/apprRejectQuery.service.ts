'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ApprRejectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apprRejectListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class ApprRejectQueryService {

    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getApprRejectList(params: ApprRejectListRequestDTO) {
        return this.angularDataService.getApprRejectList(params).pipe(
            map(response => response.body)
        )
    }

}
