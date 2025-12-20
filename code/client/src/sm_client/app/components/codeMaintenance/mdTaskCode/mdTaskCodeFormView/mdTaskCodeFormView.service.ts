'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { SaveOrUpdateDmTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateDmTaskCodeReqeustDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class MdTaskCodeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateSaveMdTaskCode(params: SaveOrUpdateDmTaskCodeRequestDTO){
        return this.angularDataService.updateMDTaskCode(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }
}

