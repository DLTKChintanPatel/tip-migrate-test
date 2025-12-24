'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { ApprRejectUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprRejectUpdateRequestDTO.model";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
  })
export class ApprRejectService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService
    }

    deleteOrReactivateApprReject(params: ApprRejectUpdateRequestDTO) {
        return this.angularDataService.updateSaveApprReject(params).pipe(
            map(response => response.body)
        )
    }

}

