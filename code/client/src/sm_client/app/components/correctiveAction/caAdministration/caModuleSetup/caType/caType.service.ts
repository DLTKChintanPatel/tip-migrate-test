// LINT_TAG 6B92DB77C1CCFAF84FB4FAB3CDF09E5B1FDA9E20CC403392F129D6F72BA24DDF
'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeRequestDTO.model';
import { CaTypeUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeUpdateSaveRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class CaTypeService {
    angularDataService: AngularDataService

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCaTypeHistList(params: CaTypeRequestDTO) {
        return this.angularDataService.getCaTypeHistList(params).pipe(map(response => response.body));
    }

    deleteCaTypeRecord(params: CaTypeRequestDTO) {
        return this.angularDataService.deleteCaTypeRecord(params).pipe(map(response => response.body));
    }

    updateSaveCaTypeRecord(params: CaTypeUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveCaTypeRecord(params).pipe(map(response => response.body));
    }
}