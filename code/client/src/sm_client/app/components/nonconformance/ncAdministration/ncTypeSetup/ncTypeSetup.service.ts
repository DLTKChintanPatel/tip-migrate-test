'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NcTypeSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeSaveRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { NcTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';

@Injectable({
  providedIn: 'root'
})
export class NcTypeSetupService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateNcType(params: NcTypeSaveRequestDTO) {
        return this.angularDataService.saveOrUpdateNcType(params);
            .pipe(map(response => response.body));
    }

    getNcProcessReportTypeRecordsList(params: NcBaseDTO) {
        return this.angularDataService.getNcProcessReportTypeRecordsList(params);
            .pipe(map(response => response.body));
    }

    deleteNcType(params: NcTypeRequestDTO) {
        return this.angularDataService.deleteNcType(params);
            .pipe(map(response => response.body));
    }

    getPopupCodeSetupData(params: BaseDTO) {
        return this.angularDataService.getPopupCodeSetupData(params).pipe(map(response => response.body));
    }
}