'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { OperationCodeQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationCodeQueryRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class OperationCodeQueryService
{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getOperationCodeQueryResult(params : OperationCodeQueryRequestDTO){
        return this.angularDataService.getOperationCodeQueryResult(params).pipe(map(response => response.body ));
    }

}

