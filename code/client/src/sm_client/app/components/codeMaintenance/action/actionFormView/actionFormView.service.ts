'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { ActionCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/actionCodeUpdateRequestDTO.model';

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

