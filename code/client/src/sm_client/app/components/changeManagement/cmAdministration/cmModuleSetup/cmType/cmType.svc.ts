// LINT_TAG 376958A865A02709CBD0E43B3A41C5A30FE9CA9358E6F1281B5E7EB1B1E9BB95
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CmTypeSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeSaveOrUpdateRequestDTO.model';
import { CmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CmTypeService {
    constructor(public angularDataService: AngularDataService) { }

    saveOrUpdateCmType(params: CmTypeSaveOrUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateCmType(params).pipe(map(response => response.body));
    }

    getCmTypeHistList(params: CmTypeRequestDTO) {
        return this.angularDataService.getCmTypeHistList(params).pipe(map(response => response.body));
    }

    deleteCmType(params: CmTypeRequestDTO) {
        return this.angularDataService.deleteCmType(params).pipe(map(response => response.body));
    }

    validateAssignToData(params: NcBaseDTO, hideLoadPanel: boolean) {
        return this.angularDataService.validateAssignToData(params, hideLoadPanel);
    }

    queryCmList(params: QueryRequestDTO) {
        return this.angularDataService.queryCmList(params).pipe(map(response => response.body));
    }
}