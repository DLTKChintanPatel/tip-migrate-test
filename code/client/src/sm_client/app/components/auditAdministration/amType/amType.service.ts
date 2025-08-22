import { AuditTypeHistoryRequestDTO } from './src/sm_client/app/common/dataservice/dto/auditTypeHistoryRequestDTO.model';
import { CodeRequestDTO } from './src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { AuditTypesRequestDTO } from './src/sm_client/app/common/dataservice/dto/auditTypesRequestDTO.model';
import { AmTypeUpdateSaveRequestDTO } from './src/sm_client/app/common/dataservice/dto/amTypeUpdateSaveRequestDTO.model';
import { map } from "rxjs/operators";
import { Injectable } from '@angular/core';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root'
})

export class AmTypeService {
    constructor(private angularDataService: AngularDataService) {}

    updateSaveAmTypeRecord(params: AmTypeUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveAmTypeRecord(params).pipe(
            map(response => response.body)
        );
    }

    getAmTypeCurrentList(params: AuditTypesRequestDTO) {  
        return this.angularDataService.getAuditTypeList(params).pipe(
            map(response => response.body)
        );
    }

    getAuditTypeHistory(params: AuditTypeHistoryRequestDTO) {
        return this.angularDataService.getAuditTypeHistory(params).pipe(
            map(response => response.body)
        );
    }

    getSupplierStatusList(params: CodeRequestDTO) {
        return this.angularDataService.getSupplierStatusList(params).pipe(
            map(response => response.body)
        );
    }
}