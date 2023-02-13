import { SaveAuditRequestDTO } from './../../../common/dataservice/dto/saveAuditRequestDTO.model';
import { UpdateCriteriaRequestDTO } from './../../../common/dataservice/dto/updateCriteriaRequestDTO.model';
import { MemoRequestDTO } from './../../../common/dataservice/dto/memoRequestDTO.model';
import { AuditIdentificationRequestDTO } from './../../../common/dataservice/dto/auditIdentificationRequestDTO.model';
import { SavedCriteriaListRequestDTO } from './../../../common/dataservice/dto/savedCriteriaListRequestDTO.model';
import { Injectable } from '@angular/core';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})

export class OfflineAuditService {
    constructor (private angularDataService: AngularDataService) {}

    getCriteria(request: SavedCriteriaListRequestDTO) {                 // TODO: it doesn't have usage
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

    // TODO: this was not present in the service.js file, was directly being called from dataservice
    // TODO: didn't need to return value PLUS map(res => res.body) was throwing error
    unlockAudit(request: AuditIdentificationRequestDTO | SaveAuditRequestDTO, cleanup: boolean) {
        return this.angularDataService.unlockAudit(request, cleanup);
    }
}