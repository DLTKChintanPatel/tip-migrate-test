// LINT_TAG C200C1E527DAB534A39AA63208194F8887932D363845420030D1D6E34A4C5C99
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CommCodeClauseCodeRelationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeClauseCodeRelationListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
@Injectable({
    providedIn: 'root',
})
export class RiMaintenanceClauseCodeService {
    constructor (public angularDataService: AngularDataService) {}
    listCommodityCodeClauseCodeRelations(params: CommCodeClauseCodeRelationListRequestDTO) {
        return this.angularDataService.listCommodityCodeClauseCodeRelations(params).pipe(map(response => response.body));
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

}

