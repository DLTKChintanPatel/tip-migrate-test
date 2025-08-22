import { TCMWOPatchRelationsRequestDTO } from './src/sm_client/app/common/dataservice/dto/tCMWOPatchRelationsRequestDTO.model';
import { TCMWOValidateRequestDTO } from './src/sm_client/app/common/dataservice/dto/tCMWOValidateRequestDTO.model';
import { Injectable } from '@angular/core';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})

export class TcmWorkOrderRelationService {
    constructor(private angularDataService: AngularDataService) {}

    validateTcmWorkOrderRelationData(params: TCMWOValidateRequestDTO) {
        return this.angularDataService.validateTcmWorkOrderRelationData(params).pipe(
            map(response => response.body)
        );
    }

    patchTcmWorkOrderRelationList(params: TCMWOPatchRelationsRequestDTO) {
        return this.angularDataService.patchTcmWorkOrderRelationList(params).pipe(
            map(response => response.body)
        );
    }
}