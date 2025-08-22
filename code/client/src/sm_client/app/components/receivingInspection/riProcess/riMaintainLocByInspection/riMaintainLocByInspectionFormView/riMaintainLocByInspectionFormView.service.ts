// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {RiRecordLocationUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/riRecordLocationUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
  
export class RiMaintainLocByInspectionFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateRiRecordLocation(params : RiRecordLocationUpdateRequestDTO) {
        return this.angularDataService.updateRiRecordLocation(params).pipe(
            map(response => response.body)
        );
    }
}

