'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {SampleAdjustRequestDTO} from "src/sm_client/app/common/dataservice/dto/sampleAdjustRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class SampleAdjustFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveSampleAdjustDetail(params: SampleAdjustRequestDTO) {
        return this.angularDataService.saveSampleAdjustDetail(params).pipe(
            map(response => response.body)
        )
    }

    getSampleAdjustSetup(params: SampleAdjustRequestDTO) {
        return this.angularDataService.getSampleAdjustSetup(params).pipe(
            map(response => response.body)
        )
    }
}

