import { SaveAuditRequestDTO } from './src/sm_client/app/common/dataservice/dto/saveAuditRequestDTO.model';
import { UpdateCriteriaRequestDTO } from './src/sm_client/app/common/dataservice/dto/updateCriteriaRequestDTO.model';
import { MemoRequestDTO } from './src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AuditIdentificationRequestDTO } from './src/sm_client/app/common/dataservice/dto/auditIdentificationRequestDTO.model';
import { SavedCriteriaListRequestDTO } from './src/sm_client/app/common/dataservice/dto/savedCriteriaListRequestDTO.model';
import { Injectable } from '@angular/core';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Observable } from "rxjs";
import { HttpResponse } from "@angular/common/http";
import { map } from "rxjs/operators";
import { RecordLockingResponseDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingResponseDTO.model';

@Injectable({
    providedIn: 'root',
})

export class OfflineAuditService {
    constructor (private angularDataService: AngularDataService) {}

    getCriteria(request: SavedCriteriaListRequestDTO) {
        return this.angularDataService.getAuditCriteria(request).pipe(
            map(res => res.body)
        );
    }

    saveCriteriaRow(request: UpdateCriteriaRequestDTO) {
        return this.angularDataService.saveAuditCriteriaRow(request, null).pipe(
            map(res => res.body)
        );
    }

    saveAuditRecord(request: SaveAuditRequestDTO) {
        return this.angularDataService.saveAuditRecord(request, false).pipe(
            map(res => res.body)
        );
    }

    getAuditIdentificationData(request: AuditIdentificationRequestDTO) {       
        return this.angularDataService.getAuditIdentificationData(request).pipe(
            map(res => res.body)
        );
    }

    getMemoText(request: MemoRequestDTO) {         
        return this.angularDataService.getAmMemoText(request).pipe(
            map(res => res.body)
        );
    }

    unlockAudit(request: AuditIdentificationRequestDTO | SaveAuditRequestDTO, cleanup: boolean) {
        return (this.angularDataService.unlockAudit(request, cleanup) as Observable<HttpResponse<RecordLockingResponseDTO>>).pipe(
            map(res => res.body)
        );
    }
}