'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {OperationCodeQueryRequestDTO} from "src/sm_client/app/common/dataservice/dto/operationCodeQueryRequestDTO.model";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import {Injectable} from "@angular/core";
@Injectable({
    providedIn: 'root',
})
export class OperationToCommonQueryService {

    constructor(public angularDataService: AngularDataService) {
    }
    getOperationCodeQueryResult(params: OperationCodeQueryRequestDTO) {
        return this.angularDataService.getOperationCodeQueryResult(params).pipe(
            map(response => response.body)
        );
    }

}

