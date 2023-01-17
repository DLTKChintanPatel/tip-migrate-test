// LINT_TAG 330B8B3D48FFAAB8D9B041E95F9B1EFAF1B28B229BAB23B789D46A9BC7F57C72
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SaveOrUpdateDmTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateDmTaskCodeReqeustDTO.model';

@Injectable({
    providedIn: 'root',
})
export class TaskCodeService {

    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateTaskCode(params: SaveOrUpdateDmTaskCodeRequestDTO) {
        return this.angularDataService.updateSaveTaskCode(params).pipe(
            map(response => response.body)
        )
    }

  
}
