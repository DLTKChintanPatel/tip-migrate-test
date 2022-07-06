// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {ChangePriorityUpdateRequestDTO} from "../../../../common/dataservice/dto/changePriorityUpdateRequestDTO.model";
import {map} from "rxjs/operators";
import {CodeUpdateRequestDTO} from "../../../../common/dataservice/dto/codeUpdateRequestDTO.model";
import {CodeCreateRequestDTO} from "../../../../common/dataservice/dto/codeCreateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
  
export class CapabilityCodeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateCapability(params: CodeUpdateRequestDTO) {
        return this.angularDataService.updateCapability(params)
            .pipe(map(response => response.body));
    }

    createCapability(params: CodeCreateRequestDTO) {
        return this.angularDataService.createCapability(params)
            .pipe(map(response => response.body));
    }
}

