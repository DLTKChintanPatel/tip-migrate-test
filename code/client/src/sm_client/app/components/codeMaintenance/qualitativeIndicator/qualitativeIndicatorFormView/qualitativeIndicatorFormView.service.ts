'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {CodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeUpdateRequestDTO.model";
import {map} from "rxjs/operators";
import {CodeCreateRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeCreateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
  
export class QualitativeIndicatorFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateQICCode(params: CodeUpdateRequestDTO) {
        return this.angularDataService.updateQICCode(params);
            .pipe(map(response => response.body));
    }

    createQICCode(params: CodeCreateRequestDTO) {
        return this.angularDataService.createQICCode(params);
            .pipe(map(response => response.body));
    }
}

