// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ClauseCodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/clauseCodeUpdateRequestDTO.model";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
  
export class RiClauseFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateClauseCode(params: ClauseCodeUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateClauseCode(params)
            .pipe(map(response => response.body));
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params)
            .pipe(map(response => response.body));
    }
}

