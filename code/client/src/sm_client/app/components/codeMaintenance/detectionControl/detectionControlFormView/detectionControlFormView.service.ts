// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import { DetectionControlUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/detectionControlUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class DetectionControlFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateDetectionControl(params: DetectionControlUpdateRequestDTO) {
        return this.angularDataService.saveUpdateDetectionControl(params).pipe(
            map(response => response.body));
    }
}

