// LINT_TAG 95748054C1F0DFCB0F6D3B3DC872FD8B0F73A1C3AAB1DB67EA4C5E93183A6A63
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiPartGroupQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riPartGroupQueryRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RiPartGroupQueryService
{
    constructor(public angularDataService: AngularDataService) {
    }

    getPartGroupListForPartGroupToCommonRel(params: RiPartGroupQueryRequestDTO) {
        return this.angularDataService.listPartGroups(params).pipe(
            map(response => response.body)
        );
    }
}

