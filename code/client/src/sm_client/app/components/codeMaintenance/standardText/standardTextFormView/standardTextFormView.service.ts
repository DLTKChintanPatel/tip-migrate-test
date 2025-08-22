// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StandardTextUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardTextUpdateRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class StandardTextFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateSaveStandardText(params: StandardTextUpdateRequestDTO) {
        return this.angularDataService.updateSaveStandardText(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(
            map(response => response.body)
        );
    }
}

