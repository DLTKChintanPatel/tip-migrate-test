// LINT_TAG C3A64B45E37FDF2F43783E212372C47C6CCF2270AB9A3843EFE6DA7476E730EA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ClassCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ClassCodeListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CriteriaClassificationQueryService {

    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getClassCodeList(params: ClassCodeListRequestDTO) {
        return this.angularDataService.getClassCodeList(params).pipe(
            map(response => response.body)
        )
    }
}
