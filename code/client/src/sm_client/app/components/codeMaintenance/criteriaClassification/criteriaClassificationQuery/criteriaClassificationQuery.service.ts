'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ClassCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/classCodeListRequestDTO.model';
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
