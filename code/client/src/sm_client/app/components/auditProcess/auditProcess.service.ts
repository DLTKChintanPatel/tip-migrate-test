import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { AmCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/amCustomDataGetRequestDTO.model";
import { AmCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/amCustomDataSaveRequestDTO.model";
import { AmDeleteScheduledAuditRequestDTO } from "src/sm_client/app/common/dataservice/dto/amDeleteScheduledAuditRequestDTO.model";
import { AmReactivateScheduledAuditRequestDTO } from "src/sm_client/app/common/dataservice/dto/amReactivateScheduledAuditRequestDTO.model";
import { AmReverseAuditRequestDTO } from "src/sm_client/app/common/dataservice/dto/amReverseAuditRequestDTO.model";
import { AmTypeUpdateSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/amTypeUpdateSaveRequestDTO.model";
import { AuditIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/auditIdentificationRequestDTO.model";
import { AuditSchedulingTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/auditSchedulingTypeRequestDTO.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { SaveAuditRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveAuditRequestDTO.model";
import { RecordLockingResponseDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingResponseDTO.model";
import { Observable } from "rxjs";
import { HttpResponse } from "@angular/common/http";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class AuditProcessService {
    constructor(private angularDataService: AngularDataService) {}

    deleteAudit(params: AmDeleteScheduledAuditRequestDTO) {
        return this.angularDataService.deleteAudit(params).pipe(
            map(res => res.body)
        );
    }

    reactivateAudit(params: AmReactivateScheduledAuditRequestDTO) {
        return this.angularDataService.reactivateAudit(params).pipe(
            map(res => res.body)
        );
    }

    getAuditSchedulingTypeSelect(params: AuditSchedulingTypeRequestDTO) {
        return this.angularDataService.getAuditSchedulingTypeSelect(params).pipe(
            map(res => res.body)
        );
    }

    unlockAudit(params: AuditIdentificationRequestDTO | SaveAuditRequestDTO, cleanup: boolean) {
        return (this.angularDataService.unlockAudit(params, cleanup) as Observable<HttpResponse<RecordLockingResponseDTO>>).pipe(
            map(res => res.body)
        );
    }

    reverseAudit(params: AmReverseAuditRequestDTO) {
        return this.angularDataService.reverseAudit(params).pipe(
            map(res => res.body)
        );
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(res => res.body)
        );
    }

    getSavedCustomElementDataForAm(params: AmCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForAm(params).pipe(
            map(res => res.body)
        );
    }

    saveCustomElementDataForAm(params: AmCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForAm(params).pipe(
            map(res => res.body)
        );
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(
            map(res => res.body)
        );
    }

    getAMPwadmin() {
        return this.angularDataService.getAMPwadmin().pipe(
            map(res => res.body)
        );
    }

    lockRecord(params: RecordLockingRequestDTO) {
        return this.angularDataService.lockRecord(params).pipe(
            map(res => res.body)
        );
    }

    recordLockStatus(params: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatus(params).pipe(
            map(res => res.body)
        );
    }

    getFracasIdentifierList(params: BaseRequestDTO) {
        return this.angularDataService.getFracasIdentifierList(params).pipe(
            map(res => res.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(
            map(res => res.body)
        );
    }

    updateSaveAmTypeRecord(params: AmTypeUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveAmTypeRecord(params).pipe(
            map(res => res.body)
        );
    }

    updateRecordLockWithNewSession(params: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(params).pipe(
            map(res => res.body)
        );
    }

    getAmTypeListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'auditTypeCode',
                "caption":   lang.TYPE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }
 
}

