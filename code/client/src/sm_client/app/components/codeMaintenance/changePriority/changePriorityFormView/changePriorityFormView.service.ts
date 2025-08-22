// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {ChangePriorityUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/changePriorityUpdateRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})
  
export class ChangePriorityFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveChangePriority(params: ChangePriorityUpdateRequestDTO) {
        return this.angularDataService.saveUpdateChangePriority(params)
            .pipe(map(response => response.body));
    }
}

