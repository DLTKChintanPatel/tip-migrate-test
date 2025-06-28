// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { MemoRequestDTO } from '../../../../common/dataservice/dto/memoRequestDTO.model';
import { ActionCodeUpdateRequestDTO } from '../../../../common/dataservice/dto/actionCodeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class ActionFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateActionCode(params : ActionCodeUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateActionCode(params).pipe(
          map(response => response.body)
        );
    }
  
    getMemoText(params : MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
          map(response => response.body)
        );
    }
}

