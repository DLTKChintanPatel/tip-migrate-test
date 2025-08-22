// LINT_TAG 6B92DB77C1CCFAF84FB4FAB3CDF09E5B1FDA9E20CC403392F129D6F72BA24DDF
'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApqTypeSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqTypeSaveOrUpdateRequestDTO.model';
import { ApqTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqTypeRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class ApqTypeService {
    angularDataService: AngularDataService

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateApqType(params: ApqTypeSaveOrUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateApqType(params)
            .pipe(map(response => response.body));
    }

    getApqTypeHistList(params: ApqTypeRequestDTO) {
        return this.angularDataService.getApqTypeHistList(params)
            .pipe(map(response => response.body));
    }

    deleteApqType(params: ApqTypeRequestDTO) {
        return this.angularDataService.deleteApqType(params)
            .pipe(map(response => response.body));
    }
}