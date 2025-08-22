// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from "rxjs/operators";
import { PreventionControlUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/preventionControlUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class PreventionControlFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdatePreventionControl(params: PreventionControlUpdateRequestDTO) {
        return this.angularDataService.saveUpdatePreventionControl(params).pipe(
            map(response => response.body));
    }

}

