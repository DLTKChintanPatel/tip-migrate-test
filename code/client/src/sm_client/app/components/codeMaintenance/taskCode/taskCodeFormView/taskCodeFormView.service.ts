// LINT_TAG 9B80E1DC653E67C29554753BFC8DAA21BF0B98F286F5AFE8ABA4DDA8755851E7
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SaveOrUpdateDmTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateDmTaskCodeReqeustDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })

export class TaskCodeFormViewService {

  angularDataService: AngularDataService;

      constructor(angularDataService: AngularDataService) {
          this.angularDataService = angularDataService;
      }

      saveUpdateTaskCode(params: SaveOrUpdateDmTaskCodeRequestDTO) {
        return this.angularDataService.updateSaveTaskCode(params).pipe(
            map(response => response.body)
        )
    }

    getMemo(params : MemoRequestDTO) {
      return this.angularDataService.getMemo(params).pipe(
        map(response => response.body)
       )
    }
}
