'use strict';
import { Injectable } from '@angular/core';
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

